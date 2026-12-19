// mod_fs: browser-side virtual file system for custom-guard mods.
// Mods (a .zip or a folder) are unpacked into IndexedDB and mirrored in memory so GML can read them synchronously.
// Paths are like "addons/Vee/icon.png". Binary files are served to GML as blob: URLs (for sprite_add / audio_create_stream).
var __mfs = {
    files: new Map(),   // path -> { blob, url, text }
    low: new Map(),     // lowercase path -> entry (O(1) case-insensitive lookup)
    ver: 0,             // bumped on every change; invalidates listing caches
    listCache: new Map(),
    ready: 0,
    status: 0,          // 0 idle, 1 busy, 2 done, -1 failed/cancelled
    message: "",
    db: null
};
var __MFS_MAX_FILE = 64 * 1024 * 1024;

function __mfsOpenDb() {
    return new Promise(function (res, rej) {
        var rq = indexedDB.open("fb3_mod_fs", 1);
        rq.onupgradeneeded = function () { rq.result.createObjectStore("files", { keyPath: "p" }); };
        rq.onsuccess = function () { res(rq.result); };
        rq.onerror = function () { rej(rq.error); };
    });
}

function __mfsTidyJson(t) {
    if (t.charCodeAt(0) === 0xFEFF) t = t.substring(1);
    var out = "", inStr = false, esc = false;
    for (var i = 0; i < t.length; i++) {
        var c = t[i];
        if (inStr) { out += c; if (esc) esc = false; else if (c === "\\") esc = true; else if (c === '"') inStr = false; continue; }
        if (c === '"') { inStr = true; out += c; continue; }
        if (c === "," ) {
            var j = i + 1;
            while (j < t.length && /\s/.test(t[j])) j++;
            if (t[j] === "]" || t[j] === "}") continue;
        }
        out += c;
    }
    return out;
}

function __mfsIsText(p) { return /\.(txt|json|ini|cfg|csv)$/i.test(p); }

async function __mfsDecode(e) {
    // decode a png to raw RGBA now, so GML can build a sprite synchronously (sprite_add from a URL is asynchronous on web)
    try {
        var bmp = await createImageBitmap(e.blob);
        var c = document.createElement("canvas");
        c.width = bmp.width; c.height = bmp.height;
        var cx = c.getContext("2d", { willReadFrequently: true });
        cx.drawImage(bmp, 0, 0);
        e.rgba = cx.getImageData(0, 0, c.width, c.height).data;
        e.w = c.width; e.h = c.height;
        if (bmp.close) bmp.close();
    } catch (x) { e.w = 0; e.h = 0; e.rgba = null; try { console.log("[mod_fs] image decode failed", x); } catch (y) {} }
}

async function __mfsDecodeAudio(e) {
    // GameMaker's audio_create_stream cannot open blob: URLs on web, so decode to 16-bit PCM for audio_create_buffer_sound
    try {
        if (e.blob.size > 3 * 1024 * 1024) return;
        var ctx = new OfflineAudioContext(1, 1, 44100);
        var ab = await ctx.decodeAudioData(await e.blob.arrayBuffer());
        var ch = Math.min(2, ab.numberOfChannels), n = ab.length, pcm = new Int16Array(n * ch);
        for (var c = 0; c < ch; c++) {
            var d = ab.getChannelData(c);
            for (var i = 0; i < n; i++) { var v = Math.max(-1, Math.min(1, d[i])); pcm[i * ch + c] = v < 0 ? v * 32768 : v * 32767; }
        }
        e.pcm = pcm; e.ach = ch; e.arate = ab.sampleRate;
    } catch (x) { e.pcm = null; try { console.log("[mod_fs] audio decode failed", x); } catch (y) {} }
}

async function __mfsAdd(p, blob) {
    var e = { blob: blob, url: "", text: "", w: 0, h: 0, rgba: null, pcm: null, ach: 0, arate: 0 };
    if (/\.png$/i.test(p)) await __mfsDecode(e);
    if (/\.(ogg|mp3|wav)$/i.test(p)) await __mfsDecodeAudio(e);
    if (__mfsIsText(p)) { try { e.text = __mfsTidyJson(await blob.text()); } catch (x) { e.text = ""; } }
    __mfs.files.set(p, e);
    __mfs.low.set(p.toLowerCase(), e);
    __mfs.ver++;
}

async function __mfsLoadAll() {
    try {
        __mfs.db = await __mfsOpenDb();
        await new Promise(function (res) {
            var tx = __mfs.db.transaction("files", "readonly");
            var rq = tx.objectStore("files").getAll();
            rq.onsuccess = async function () {
                for (var i = 0; i < rq.result.length; i++) await __mfsAdd(rq.result[i].p, rq.result[i].blob);
                res();
            };
            rq.onerror = function () { res(); };
        });
    } catch (e) { /* no IndexedDB: mods only live until the page is closed */ }
    __mfs.ready = 1;
}

// ---- zip reading (stored + deflate, via DecompressionStream) ----
async function __mfsInflate(bytes) {
    var ds = new DecompressionStream("deflate-raw");
    var w = ds.writable.getWriter();
    w.write(bytes); w.close();
    return new Uint8Array(await new Response(ds.readable).arrayBuffer());
}

async function __mfsReadZip(file) {
    var buf = new Uint8Array(await file.arrayBuffer());
    var dv = new DataView(buf.buffer);
    var eocd = -1;
    for (var i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
        if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("Not a valid zip file");
    var count = dv.getUint16(eocd + 10, true);
    var pos = dv.getUint32(eocd + 16, true);
    var out = [];
    var dec = new TextDecoder("utf-8");
    for (var n = 0; n < count; n++) {
        if (dv.getUint32(pos, true) !== 0x02014b50) break;
        var flags = dv.getUint16(pos + 8, true);
        var method = dv.getUint16(pos + 10, true);
        var csize = dv.getUint32(pos + 20, true);
        var usize = dv.getUint32(pos + 24, true);
        var nlen = dv.getUint16(pos + 28, true);
        var elen = dv.getUint16(pos + 30, true);
        var clen = dv.getUint16(pos + 32, true);
        var loff = dv.getUint32(pos + 42, true);
        var name = dec.decode(buf.subarray(pos + 46, pos + 46 + nlen));
        pos += 46 + nlen + elen + clen;
        if (name.endsWith("/")) continue;
        if (usize > __MFS_MAX_FILE) continue;
        var lnlen = dv.getUint16(loff + 26, true);
        var lelen = dv.getUint16(loff + 28, true);
        var start = loff + 30 + lnlen + lelen;
        var raw = buf.subarray(start, start + csize);
        (function (nm, md, rw) {
            out.push({ path: nm, get: async function () {
                if (md === 0) return new Blob([rw]);
                if (md === 8) return new Blob([await __mfsInflate(rw)]);
                throw new Error("Unsupported zip compression");
            } });
        })(name, method, raw);
    }
    return out;
}

// ---- decide where files go ----
function __mfsClean(p) {
    var parts = String(p).replace(/\\/g, "/").split("/").filter(function (s) { return s !== "" && s !== "." && s !== ".."; });
    return parts;
}

function __mfsPlan(entries) {
    // returns [{ src: entry, dest: "addons/Name/rel" }]
    var plan = [];
    var all = entries.map(function (e) { return { e: e, parts: __mfsClean(e.path) }; })
        .filter(function (x) { return x.parts.length > 0 && x.parts[0] !== "__MACOSX" && !/\.win$/i.test(x.parts[x.parts.length - 1]); });
    var low = function (s) { return s.toLowerCase(); };
    // 1) archive already has addons/ or skins/ at depth 0 or 1
    var rooted = false;
    all.forEach(function (x) {
        for (var d = 0; d <= 1 && d < x.parts.length - 1; d++) {
            var s = low(x.parts[d]);
            if (s === "addons" || s === "skins") {
                plan.push({ src: x.e, dest: s + "/" + x.parts.slice(d + 1).join("/") });
                rooted = true;
                return;
            }
        }
    });
    if (rooted) return plan;
    // 2) find guard roots: folders holding extras_info.txt (addon) or data.txt + sprites/ (skin)
    var roots = {};
    all.forEach(function (x) {
        var f = low(x.parts[x.parts.length - 1]);
        if (f === "extras_info.txt" && x.parts.length >= 2) roots[x.parts.slice(0, -1).join("/")] = "addons";
    });
    all.forEach(function (x) {
        var f = low(x.parts[x.parts.length - 1]);
        if (f === "data.txt" && x.parts.length >= 2) {
            var dir = x.parts.slice(0, -1).join("/");
            if (!roots[dir] && all.some(function (y) { return y.parts.join("/").toLowerCase().indexOf(dir.toLowerCase() + "/sprites/") === 0; })) roots[dir] = "skins";
        }
    });
    Object.keys(roots).forEach(function (dir) {
        var dparts = dir.split("/");
        var name = dparts[dparts.length - 1];
        all.forEach(function (x) {
            var j = x.parts.join("/");
            if (j.indexOf(dir + "/") === 0) plan.push({ src: x.e, dest: roots[dir] + "/" + name + "/" + j.substring(dir.length + 1) });
        });
    });
    // 3) a single loose guard folder given as zip contents without extras_info.txt is rejected
    return plan;
}

async function __mfsInstall(entries) {
    var plan = __mfsPlan(entries);
    if (plan.length === 0) throw new Error("No guard found (needs extras_info.txt)");
    // remove old copies of the same guards
    var tops = {};
    plan.forEach(function (p) { var s = p.dest.split("/"); tops[s[0] + "/" + s[1]] = 1; });
    Object.keys(tops).forEach(function (t) { __mfsRemoveSync(t); });
    var names = Object.keys(tops).map(function (t) { return t.split("/")[1]; });
    var written = [];
    for (var i = 0; i < plan.length; i++) {
        var blob = await plan[i].src.get();
        await __mfsAdd(plan[i].dest, blob);
        written.push(plan[i].dest);
    }
    if (__mfs.db) {
        await new Promise(function (res) {
            var tx = __mfs.db.transaction("files", "readwrite");
            var st = tx.objectStore("files");
            written.forEach(function (p) { st.put({ p: p, blob: __mfs.files.get(p).blob }); });
            tx.oncomplete = res; tx.onerror = res; tx.onabort = res;
        });
    }
    var ok = 0, bad = [];
    written.forEach(function (p) {
        if (/\.png$/i.test(p)) { var e = __mfs.files.get(p); if (e && e.rgba) ok++; else bad.push(p); }
    });
    __mfs.report = ok + " images decoded" + (bad.length ? ", " + bad.length + " FAILED" : "");
    try { console.log("[mod_fs] installed " + names.join(", ") + ": " + __mfs.report, bad); } catch (x) {}
    return names;
}

function __mfsRemoveSync(prefix) {
    var pre = prefix + "/";
    var del = [];
    __mfs.files.forEach(function (v, k) { if (k.indexOf(pre) === 0) { if (v.url) URL.revokeObjectURL(v.url); del.push(k); } });
    del.forEach(function (k) { __mfs.files.delete(k); __mfs.low.delete(k.toLowerCase()); });
    __mfs.ver++;
    if (__mfs.db && del.length) {
        try {
            var tx = __mfs.db.transaction("files", "readwrite");
            var st = tx.objectStore("files");
            del.forEach(function (k) { st.delete(k); });
        } catch (e) {}
    }
    return del.length;
}

async function __mfsHandleFiles(fileList, kind) {
    __mfs.status = 1; __mfs.message = "";
    try {
        var entries = [];
        var files = Array.prototype.slice.call(fileList);
        for (var i = 0; i < files.length; i++) {
            var f = files[i];
            if (kind === "zip" || /\.zip$/i.test(f.name)) {
                var z = await __mfsReadZip(f);
                entries = entries.concat(z);
            } else {
                (function (ff) { entries.push({ path: ff.webkitRelativePath || ff.name, get: async function () { return ff; } }); })(f);
            }
        }
        var names = await __mfsInstall(entries);
        __mfs.message = names.join(", ") + " (" + __mfs.report + ")";
        __mfs.status = 2;
    } catch (e) {
        __mfs.message = (e && e.message) ? e.message : "Install failed";
        __mfs.status = -1;
    }
}

// Install a mod from pasted text (for networks/schools that block mod sites): a direct link to the .zip, or the zip as base64
async function __mfsFromText(text) {
    __mfs.status = 1; __mfs.message = "";
    try {
        text = String(text || "").trim();
        if (!text) throw new Error("Nothing pasted");
        var blob;
        if (/^https?:\/\//i.test(text)) {
            var r;
            try { r = await fetch(text.split(/\s+/)[0]); } catch (e) { throw new Error("Could not download that link (blocked or no CORS). Paste the base64 code instead."); }
            if (!r.ok) throw new Error("Download failed: HTTP " + r.status);
            blob = await r.blob();
        } else {
            var b64 = text.replace(/^data:[^,]*,/, "").replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
            var bin;
            try { bin = atob(b64); } catch (e) { throw new Error("That text is not a link or valid base64"); }
            var u8 = new Uint8Array(bin.length);
            for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
            blob = new Blob([u8]);
        }
        var z = await __mfsReadZip(blob);
        var names = await __mfsInstall(z);
        __mfs.message = names.join(", ") + " (" + __mfs.report + ")";
        __mfs.status = 2;
    } catch (e) {
        __mfs.message = (e && e.message) ? e.message : "Install failed";
        __mfs.status = -1;
    }
}

function mod_fs_init() {
    if (!__mfs.started) { __mfs.started = true; __mfsLoadAll(); }
    return 1;
}

function mod_fs_ready() { mod_fs_init(); return __mfs.ready; }

function mod_fs_pick(kind) {
    try {
        mod_fs_init();
        var input = document.createElement("input");
        input.type = "file";
        if (kind === "folder") { input.webkitdirectory = true; input.multiple = true; }
        else { input.accept = ".zip,application/zip,application/x-zip-compressed,application/octet-stream"; input.multiple = true; }
        input.style.display = "none";
        document.body.appendChild(input);
        __mfs.status = 1; __mfs.message = "";
        var done = false;
        input.addEventListener("change", function () {
            done = true;
            if (input.files && input.files.length) __mfsHandleFiles(input.files, kind).then(function () { input.remove(); });
            else { __mfs.status = -1; __mfs.message = "Cancelled"; input.remove(); }
        });
        function __cancel() { if (!done) { done = true; __mfs.status = -1; __mfs.message = "Cancelled"; input.remove(); } }
        input.addEventListener("cancel", __cancel);
        // Mobile browsers (iOS Safari, many Android browsers) only open a file dialog from a real tap handler, but
        // GameMaker reads the tap a frame later in its Step event. If the click is not allowed, show a tap target
        // whose own handler opens the dialog.
        var needTap = false;
        try { if (navigator.userActivation && !navigator.userActivation.isActive) needTap = true; } catch (e) {}
        try { if (window.matchMedia && matchMedia("(pointer:coarse)").matches) needTap = true; } catch (e) {}
        if (kind !== "folder") needTap = true;
        if (needTap) {
            var ov = document.createElement("div");
            ov.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;z-index:2147483646;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px;font-family:sans-serif;color:#fff";
            var btn = document.createElement("button");
            btn.textContent = kind === "folder" ? "Choose mod folder" : "Choose mod .zip file";
            btn.style.cssText = "font-size:22px;padding:18px 28px;border-radius:10px;border:0;background:#fff;color:#000";
            var cn = document.createElement("button");
            cn.textContent = "Cancel";
            cn.style.cssText = "font-size:16px;padding:10px 20px;border-radius:8px;border:1px solid #fff;background:transparent;color:#fff";
            ov.appendChild(btn);
            if (kind !== "folder") {
                var pb = document.createElement("button");
                pb.textContent = "Paste link or code";
                pb.style.cssText = "font-size:18px;padding:12px 24px;border-radius:10px;border:0;background:#ddd;color:#000";
                pb.addEventListener("click", function () {
                    ov.innerHTML = "";
                    var ta = document.createElement("textarea");
                    ta.placeholder = "Paste a direct link to the mod .zip, or the zip as base64 text";
                    ta.style.cssText = "width:min(560px,90vw);height:140px;font:14px monospace";
                    var go = document.createElement("button");
                    go.textContent = "Install";
                    go.style.cssText = btn.style.cssText;
                    go.addEventListener("click", function () { done = true; var t = ta.value; ov.remove(); input.remove(); __mfsFromText(t); });
                    ov.appendChild(ta); ov.appendChild(go); ov.appendChild(cn);
                    ta.focus();
                });
                ov.appendChild(pb);
            }
            ov.appendChild(cn);
            document.body.appendChild(ov);
            btn.addEventListener("click", function () { ov.remove(); input.click(); });
            cn.addEventListener("click", function () { ov.remove(); __cancel(); });
            return 1;
        }
        input.click();
        return 1;
    } catch (e) { __mfs.status = -1; __mfs.message = "File picker unavailable"; return 0; }
}

function mod_fs_status() { return __mfs.status; }
function mod_fs_message() { return __mfs.message; }
function mod_fs_ack() { if (__mfs.status !== 1) __mfs.status = 0; return 1; }

function mod_fs_list(dir) {
    var d = String(dir).replace(/\\/g, "/").replace(/\/+$/, "");
    var ck = d.toLowerCase();
    var hit = __mfs.listCache.get(ck);
    if (hit && hit.ver === __mfs.ver) return hit.json;
    var pre = d === "" ? "" : d + "/";
    var seen = {};
    var out = [];
    var lowPre = pre.toLowerCase();
    __mfs.files.forEach(function (v, k) {
        if (k.toLowerCase().indexOf(lowPre) !== 0) return;
        var rest = k.substring(pre.length);
        var i = rest.indexOf("/");
        var name = i < 0 ? rest : rest.substring(0, i);
        var isDir = i >= 0 ? 1 : 0;
        var key = name + "|" + isDir;
        if (!seen[key]) { seen[key] = 1; out.push({ n: name, d: isDir }); }
    });
    var json = JSON.stringify(out);
    __mfs.listCache.set(ck, { ver: __mfs.ver, json: json });
    return json;
}

function __mfsFind(path) {
    var p = __mfsClean(path).join("/");
    if (__mfs.files.has(p)) return __mfs.files.get(p);
    return __mfs.low.get(p.toLowerCase()) || null;
}

function mod_fs_exists(path) { return __mfsFind(path) ? 1 : 0; }
function mod_fs_text(path) { var e = __mfsFind(path); return e ? e.text : ""; }
function mod_fs_url(path) {
    var e = __mfsFind(path);
    if (!e) return "";
    if (!e.url) e.url = URL.createObjectURL(e.blob);
    return e.url;
}
function mod_fs_remove(top) { return __mfsRemoveSync(__mfsClean(top).join("/")); }

// ---- synchronous image access for GML (decoded RGBA, base64) ----
function mod_fs_img_w(path) { var e = __mfsFind(path); return (e && e.rgba) ? e.w : 0; }
function mod_fs_img_h(path) { var e = __mfsFind(path); return (e && e.rgba) ? e.h : 0; }
function mod_fs_img_b64(path) {
    var e = __mfsFind(path);
    if (!e || !e.rgba) return "";
    var a = e.rgba, parts = [];
    for (var i = 0; i < a.length; i += 0x8000) parts.push(String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)));
    return btoa(parts.join(""));
}

function mod_fs_aud_ch(path) { var e = __mfsFind(path); return (e && e.pcm) ? e.ach : 0; }
function mod_fs_aud_rate(path) { var e = __mfsFind(path); return (e && e.pcm) ? e.arate : 0; }
function mod_fs_aud_b64(path) {
    var e = __mfsFind(path);
    if (!e || !e.pcm) return "";
    var a = new Uint8Array(e.pcm.buffer), parts = [];
    for (var i = 0; i < a.length; i += 0x8000) parts.push(String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)));
    return btoa(parts.join(""));
}

// ---- mods bundled with the game (zip files shipped as included files) ----
function mod_fs_bundled_install(url) {
    mod_fs_init();
    __mfs.status = 1; __mfs.message = "";
    (async function () {
        try {
            var bases = [String(url), "./" + String(url).replace(/^[.\/]+/, ""), "/" + String(url).replace(/^[.\/]+/, "")];
            var blob = null;
            for (var i = 0; i < bases.length && !blob; i++) {
                try {
                    var r = await fetch(bases[i]);
                    if (r.ok) blob = await r.blob();
                } catch (x) {}
            }
            if (!blob) throw new Error("Bundled mod file not found");
            var z = await __mfsReadZip(blob);
            var names = await __mfsInstall(z);
            __mfs.message = names.join(", ") + " (" + __mfs.report + ")";
            __mfs.status = 2;
        } catch (e) {
            __mfs.message = (e && e.message) ? e.message : "Install failed";
            __mfs.status = -1;
        }
    })();
    return 1;
}


// ---- save backup export / import (browser download + file picker) ----
var __fbImp = { status: 0, content: "" };
function fb_file_export(name, content) {
    var blob = new Blob([String(content)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = String(name);
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    return 1;
}
function fb_file_import_start() {
    __fbImp.status = 0; __fbImp.content = "";
    var input = document.createElement("input");
    input.type = "file"; input.accept = ".json,application/json,text/plain";
    input.onchange = function (e) {
        var f = e.target.files && e.target.files[0];
        if (!f) { __fbImp.status = -1; return; }
        var r = new FileReader();
        r.onload = function (ev) { __fbImp.content = String(ev.target.result); __fbImp.status = 1; };
        r.onerror = function () { __fbImp.status = -1; };
        r.readAsText(f, "UTF-8");
    };
    input.addEventListener("cancel", function () { if (__fbImp.status === 0) __fbImp.status = -1; });
    input.click();
    return 1;
}
function fb_file_import_status() { return __fbImp.status; }
function fb_file_import_content() { return __fbImp.content; }


// dev autotest hook: ?fb_at=... in the page URL (empty string when absent)
function mod_fs_url_param(name) {
    try { return new URLSearchParams(window.location.search).get(String(name)) || ""; } catch (x) { return ""; }
}


// ===== crash reporter (web) =====
// fb_crash_report(text): sends the report to the developer's Discord webhook and shows a readable crash screen
// with Copy / Report on GitHub / Reload. Also catches wasm-level aborts that never reach GML.
// relay Worker (~/ports/frickbears-crash-worker); the Discord webhook itself stays a Cloudflare secret
var __FB_CRASH_RELAY = "https://frickbears-crash.naotomori2031.workers.dev";
var __fbCrash = { sent: {}, shown: false };

function __fbCrashAllowSend(key) {
    if (__fbCrash.sent[key]) return false;
    __fbCrash.sent[key] = true;
    // the same crash (first report line) is sent once per browser per UTC day: a player reloading into the same crash
    // produced 16-32 identical reports a day (2 iPhones and 1 Chromebook were 67 of 142 reports in 3 days)
    try {
        var day = new Date().toISOString().slice(0, 10), kk = String(key).split("\n").slice(0, 3).join("|").replace(/\d+/g, "N").slice(0, 160);
        var seen = JSON.parse(localStorage.getItem("fb_crash_days") || "{}");
        if (seen.d !== day) seen = { d: day };
        if (seen[kk]) return false;
        seen[kk] = 1;
        localStorage.setItem("fb_crash_days", JSON.stringify(seen));
    } catch (x) {}
    // at most 60 reports per hour per browser, so a crash loop can't flood the channel
    try {
        var now = Date.now(), log = JSON.parse(localStorage.getItem("fb_crash_log") || "[]");
        log = log.filter(function (t) { return now - t < 3600000; });
        if (log.length >= 60) return false;
        log.push(now);
        localStorage.setItem("fb_crash_log", JSON.stringify(log));
    } catch (x) {}
    return true;
}

function __fbCrashSend(text, onDone) {
    try {
        if (text.indexOf("FRICKBEARS CRASH") !== 0) text = "FRICKBEARS CRASH\n" + text;
        // text/plain is a "simple" request: no CORS preflight
        fetch(__FB_CRASH_RELAY, { method: "POST", body: text.slice(0, 30000), headers: { "Content-Type": "text/plain" } })
            .then(function (r) { onDone(r.ok); }, function () { onDone(false); });
    } catch (x) { onDone(false); }
}

function __fbCrashScreen(text, sending) {
    // A fullscreen canvas hides everything outside it and a locked pointer cannot click the buttons, so the
    // crash text was invisible/unusable for players in fullscreen or first-person: release both first.
    try { if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock(); } catch (x) {}
    try {
        var fse = document.fullscreenElement || document.webkitFullscreenElement;
        if (fse) { var ex = document.exitFullscreen || document.webkitExitFullscreen; if (ex) { var pr = ex.call(document); if (pr && pr.catch) pr.catch(function () {}); } }
    } catch (x) {}
    try {
        var old = document.getElementById("fb-crash");
        if (old) old.remove();
        var d = document.createElement("div");
        d.id = "fb-crash";
        d.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(10,10,14,.94);color:#eee;" +
            "font:15px/1.4 system-ui,sans-serif;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box";
        var box = document.createElement("div");
        box.style.cssText = "max-width:820px;width:100%;max-height:100%;display:flex;flex-direction:column;gap:10px";
        var h = document.createElement("div");
        h.style.cssText = "font-size:22px;font-weight:700";
        h.textContent = "The game crashed";
        var st = document.createElement("div");
        st.id = "fb-crash-status";
        st.textContent = sending ? "Sending the error to the developer..." : "Copy the text below and post it in a GitHub issue.";
        var pre = document.createElement("pre");
        pre.style.cssText = "margin:0;padding:12px;background:#000;border:1px solid #444;border-radius:6px;overflow:auto;" +
            "white-space:pre-wrap;word-break:break-word;font:13px/1.35 ui-monospace,Consolas,monospace;flex:1 1 auto;min-height:120px";
        pre.textContent = text;
        var row = document.createElement("div");
        row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap";
        function btn(label, fn) {
            var b = document.createElement("button");
            b.textContent = label;
            b.style.cssText = "padding:8px 14px;font:600 14px system-ui,sans-serif;border:0;border-radius:6px;background:#3a6df0;color:#fff;cursor:pointer";
            b.onclick = fn; row.appendChild(b); return b;
        }
        var cb = btn("Copy error", function () {
            var done = function () { cb.textContent = "Copied!"; };
            try { navigator.clipboard.writeText(text).then(done, function () { selectPre(); }); } catch (x) { selectPre(); }
        });
        function selectPre() { var r = document.createRange(); r.selectNodeContents(pre); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
        btn("Report on GitHub", function () {
            var first = (text.split("\n")[0] || "Crash").slice(0, 90);
            var body = "**What were you doing when it crashed?**\n\n\n**Crash report (filled in automatically):**\n```\n" + text.slice(0, 5000) + "\n```";
            window.open("https://github.com/Reeyuki/frickbears3port/issues/new?title=" + encodeURIComponent("Crash: " + first) +
                "&body=" + encodeURIComponent(body), "_blank", "noopener");
        });
        btn("Reload game", function () { location.reload(); });
        box.appendChild(h); box.appendChild(st); box.appendChild(pre); box.appendChild(row);
        d.appendChild(box);
        document.body.appendChild(d);
    } catch (x) {}
}

function fb_crash_report(text) {
    text = String(text);
    try { console.error("FB_CRASH\n" + text); } catch (x) {}
    try { localStorage.setItem("fb_last_crash", text); } catch (x) {}
    var key = text.split("\n").slice(0, 3).join("\n");
    var send = __fbCrashAllowSend(key);
    __fbCrashScreen(text, send);
    if (/Memory allocation failed|out of memory|memory access out of bounds/i.test(text)) {
        try {
            var st0 = document.getElementById("fb-crash-status");
            if (st0 && st0.parentNode) {
                var hint = document.createElement("div");
                hint.style.cssText = "margin:6px 0;color:#ffd27a";
                hint.textContent = "The device ran out of memory. Close other tabs/apps and reload; on iPhone/iPad, reload the page in Safari (not inside another app) and avoid Private mode.";
                st0.parentNode.insertBefore(hint, st0);
            }
        } catch (x) {}
    }
    if (send) __fbCrashSend(text, function (ok) {
        var st = document.getElementById("fb-crash-status");
        if (st) st.textContent = ok ? "The error was sent to the developer automatically. Thanks! You can also post it on GitHub with what you were doing."
                                    : "Could not send the error automatically. Please copy it and post it in a GitHub issue.";
    });
    else {
        var st = document.getElementById("fb-crash-status");
        if (st) st.textContent = "This error was already reported. You can still copy it or post it on GitHub.";
    }
    return 1;
}

// ===== player counter (anonymous) =====
// One tiny ping per browser per UTC day, sent ~8 s after the game loads: a random id kept in localStorage (no IP,
// no user agent stored), so the relay can count unique players without any per-session or per-crash spam.
// Skipped for autotests (?fb_at) and when localStorage is unavailable (cannot dedupe -> do not send).
(function () {
    try {
        if (/[?&]fb_at=/.test(location.search)) return;
        setTimeout(function () {
            try {
                var day = new Date().toISOString().slice(0, 10);
                if (localStorage.getItem("fb_ping_day") === day) return;
                var id = localStorage.getItem("fb_pid");
                if (!id) {
                    id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID().replace(/-/g, "") :
                        (Math.random().toString(36).slice(2) + Date.now().toString(36) + Math.random().toString(36).slice(2));
                    localStorage.setItem("fb_pid", id);
                }
                localStorage.setItem("fb_ping_day", day); // set first: a failing relay must not be retried every load
                var build = (typeof __FB_BUILD !== "undefined" && __FB_BUILD) ? String(__FB_BUILD).slice(0, 24) : "?";
                fetch(__FB_CRASH_RELAY + "/ping", { method: "POST", body: "FBPING " + id + " " + build, headers: { "Content-Type": "text/plain" }, keepalive: true }).catch(function () {});
            } catch (x) {}
        }, 8000);
    } catch (x) {}
})();

// last game state pushed from GML (room / night / mode / fps), so wasm-level crash reports say where they happened
var __fbCrashState = "";
function fb_crash_context(s) { __fbCrashState = String(s); return 1; }

// ---- diagnostics appended to every crash report (no storage, nothing sent unless a crash happens) ----
// 1. breadcrumbs: last events pushed from GML (room changes, loads, jumpscares ...)
var __fbCrumbs = [];
function __fbCrumb(m) {
    try { __fbCrumbs.push(Math.round(performance.now() / 1000) + "s " + String(m).slice(0, 80)); if (__fbCrumbs.length > 30) __fbCrumbs.shift(); } catch (x) {}
}
function fb_mark(name) { __fbCrumb(name); return 1; }
// Touch controls (overlay lives in index.html): drag deltas on the canvas for freeroam look; 0 when touch mode is off.
function fb_touch_dx() { var t = window.__fbTouch; if (!t || !t.on) return 0; var v = t.dx; t.dx = 0; return v; }
function fb_touch_dy() { var t = window.__fbTouch; if (!t || !t.on) return 0; var v = t.dy; t.dy = 0; return v; }
// One-time device check for first-launch tuning: 0 = nothing to do (desktop, or already tuned), 1 = phone/tablet, 2 = weak device
// (<= 2 GB, <= 2 cores, or a phone with <= 4 GB). Returns non-zero only once per browser, so later setting changes are never overridden.
function fb_device_class() {
    try {
        if (localStorage.getItem("fb_tuned")) return 0;
        var ua = navigator.userAgent || "", mem = navigator.deviceMemory || 8, cores = navigator.hardwareConcurrency || 8;
        var phone = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform || ""));
        var c = phone ? 1 : 0;
        if (mem <= 2 || cores <= 2 || (phone && mem <= 4)) c = 2;
        if (c) localStorage.setItem("fb_tuned", "1");
        return c;
    } catch (e) { return 0; }
}
function fb_touch_on() { var t = window.__fbTouch; return (t && t.on) ? 1 : 0; }
// 2. memory samples: GML pushes its own counters, JS adds wasm heap + JS heap
var __fbSamples = [];
function __fbHeapMB() {
    var r = "";
    try {
        var M = window.Module || {};
        var b = (M.HEAPU8 && M.HEAPU8.buffer) || (window.wasmMemory && window.wasmMemory.buffer) || (M.wasmMemory && M.wasmMemory.buffer);
        if (b) r += "wasm " + Math.round(b.byteLength / 1048576) + "MB";
    } catch (x) {}
    try { if (performance.memory) r += (r ? " " : "") + "jsheap " + Math.round(performance.memory.usedJSHeapSize / 1048576) + "/" + Math.round(performance.memory.jsHeapSizeLimit / 1048576) + "MB"; } catch (x) {}
    return r || "n/a";
}
function fb_crash_stats(gml) {
    try { __fbSamples.push(Math.round(performance.now() / 1000) + "s [" + String(gml) + "] " + __fbHeapMB()); if (__fbSamples.length > 6) __fbSamples.shift(); } catch (x) {}
    return 1;
}
// 3. console capture: last errors / warnings (the runner often logs the reason right before a trap)
var __fbConsole = [];
try {
    ["error", "warn"].forEach(function (lvl) {
        var orig = console[lvl];
        console[lvl] = function () {
            try {
                var t = [].slice.call(arguments).map(function (a) { try { return typeof a === "string" ? a : (a && a.message) || JSON.stringify(a); } catch (x) { return String(a); } }).join(" ");
                if (t.indexOf("FB_CRASH") !== 0 && t.indexOf("FB_JS_ERROR") !== 0) {
                    __fbConsole.push(Math.round(performance.now() / 1000) + "s " + lvl + ": " + t.slice(0, 160));
                    if (__fbConsole.length > 20) __fbConsole.shift();
                }
            } catch (x) {}
            return orig.apply(this, arguments);
        };
    });
} catch (x) {}
// 4. WebGL context loss / page visibility
var __fbEvents = [];
function __fbEvt(m) { try { __fbEvents.push(Math.round(performance.now() / 1000) + "s " + m); if (__fbEvents.length > 15) __fbEvents.shift(); __fbCrumb(m); } catch (x) {} }
try {
    window.addEventListener("webglcontextlost", function () { __fbEvt("WEBGL CONTEXT LOST"); }, true);
    window.addEventListener("webglcontextrestored", function () { __fbEvt("webgl context restored"); }, true);
    document.addEventListener("visibilitychange", function () { __fbEvt("visibility " + document.visibilityState); });
    window.addEventListener("pagehide", function () { __fbEvt("pagehide"); });
    window.addEventListener("offline", function () { __fbEvt("offline"); });
} catch (x) {}
// 5. failed fetch / XHR (split .dat parts, audio, textures): a partial download corrupts lookups
var __fbNetFails = [];
function __fbNetFail(u, why) {
    try { __fbNetFails.push(Math.round(performance.now() / 1000) + "s " + String(why) + " " + String(u).replace(/^https?:\/\/[^\/]+\//, "").slice(0, 80)); if (__fbNetFails.length > 10) __fbNetFails.shift(); } catch (x) {}
}
try {
    if (window.fetch) {
        var __ofetch = window.fetch;
        window.fetch = function (input) {
            var u = (input && input.url) || input;
            var p = __ofetch.apply(this, arguments);
            try { p.then(function (r) { if (r && !r.ok) __fbNetFail(u, "HTTP " + r.status); }, function (e) { __fbNetFail(u, "fetch " + (e && e.message)); }); } catch (x) {}
            return p;
        };
    }
    var __oxo = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (m, u) {
        var self = this;
        try {
            this.addEventListener("loadend", function () { if (self.status >= 400 || self.status === 0) __fbNetFail(u, "XHR " + self.status); });
        } catch (x) {}
        return __oxo.apply(this, arguments);
    };
} catch (x) {}
// WebGL support probe on a throwaway canvas (what the browser offers, GPU renderer), only run when a report is built
function __fbGlProbe() {
    try {
        var c = document.createElement("canvas"), r = "";
        var g2 = c.getContext("webgl2");
        var g = g2 || document.createElement("canvas").getContext("webgl");
        if (g) { var e = g.getExtension("WEBGL_debug_renderer_info"); r = e ? String(g.getParameter(e.UNMASKED_RENDERER_WEBGL)).slice(0, 80) : "?"; }
        return "gl: webgl2=" + !!g2 + " webgl=" + !!g + (r ? " renderer=" + r : "") + (window.__fbGlFail ? " ctxFail=" + window.__fbGlFail : "");
    } catch (x) { return "gl: probe failed"; }
}
function __fbDiag() {
    try {
        var o = "\n--- diagnostics ---\nheap now: " + __fbHeapMB() + "\nuptime: " + Math.round(performance.now() / 1000) + "s\n" + __fbGlProbe();
        if (__fbSamples.length) o += "\nsamples (gml counters + heap):\n  " + __fbSamples.join("\n  ");
        if (__fbCrumbs.length) o += "\nbreadcrumbs (oldest first):\n  " + __fbCrumbs.join("\n  ");
        if (__fbEvents.length) o += "\npage events:\n  " + __fbEvents.join("\n  ");
        if (__fbNetFails.length) o += "\nfailed requests:\n  " + __fbNetFails.join("\n  ");
        if (__fbConsole.length) o += "\nlast console errors/warnings:\n  " + __fbConsole.join("\n  ");
        return o;
    } catch (x) { return ""; }
}

// which deploy is running: the jsDelivr commit the runner/assets were loaded from ("local" when served directly)
// stamped at build time by the deploy flow (git describe of the source repo); see CONTEXT.md
var __FB_BUILD = "c8b5d7a0-yyc";
function __fbDeploy() {
    if (__FB_BUILD.indexOf("__FB_BUILD") < 0) return __FB_BUILD;
    try {
        var urls = [].slice.call(document.scripts).map(function (x) { return x.src || ""; });
        try { urls = urls.concat(performance.getEntriesByType("resource").map(function (e) { return e.name; })); } catch (x) {}
        for (var i = 0; i < urls.length; i++) {
            var m = /frickbears3port@([0-9a-f]{7,40})/i.exec(urls[i]);
            if (m) return m[1].slice(0, 7);
        }
    } catch (x) {}
    return "local";
}

// extra details only JS knows, appended to the GML report
function fb_crash_env() {
    try {
        return "browser: " + navigator.userAgent + " | build: " + __fbDeploy() + "\npage: " + location.href.split("?")[0] +
            "\nscreen: " + screen.width + "x" + screen.height + " dpr " + (window.devicePixelRatio || 1) +
            "\nmemory: " + (navigator.deviceMemory || "?") + " GB, cores " + (navigator.hardwareConcurrency || "?") + __fbDiag();
    } catch (x) { return ""; }
}

// wasm aborts / out-of-memory never reach the GML handler
try {
    var __fbWasmErr = function (msg, err) {
        var s = String(msg || "") + (err && err.stack ? "\n" + err.stack : "");
        var isWasm = (typeof WebAssembly !== "undefined" && err instanceof WebAssembly.RuntimeError) ||
            /abort\(|Aborted|out of memory|unreachable|memory access out of bounds|RangeError: Maximum call stack/i.test(s);
        // wasm never loaded (old browser): tell the player instead of reporting a crash
        if (/CompileError|doesn't parse|unexpected section|WebAssembly\.instantiate/i.test(s) && /Aborted|failed to asynchronously prepare wasm/i.test(s)) {
            try { if (!document.getElementById("fb-old-browser")) { var ob = document.createElement("div"); ob.id = "fb-old-browser"; ob.style.cssText = "position:fixed;inset:0;z-index:99999;background:#000;color:#fff;font:16px sans-serif;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px"; ob.textContent = "This game needs a newer browser (WebAssembly exceptions). Please update Chrome, Edge, Firefox or Safari and reload."; document.body.appendChild(ob); } } catch (x) {}
            return;
        }
        // GL context unavailable/lost at startup: noisy duplicate, already visible in page events
        if (/reading 'depthRange'/.test(s)) {
            __fbEvt("depthRange TypeError (GL context missing)");
            // one report per browser per day (with the gl probe line), not one per reload
            try { var gd = new Date().toISOString().slice(0, 10); if (localStorage.getItem("fb_gl_rep") === gd) return; localStorage.setItem("fb_gl_rep", gd); } catch (x) { return; }
        }
        if (!isWasm) {
            // any other uncaught JS error (TypeError etc.); skip browser noise
            if (/ResizeObserver loop|^Script error\.?$|^\s*$|[Pp]ointer ?lock|requestPointerLock|audio device|Context is closed|AudioDestinationNode|^Load failed$/i.test(String(msg || ""))) return;
            // silent: no crash screen, the game may well keep running
            var jt = "JS ERROR (non-fatal, no crash screen)\n" + (__fbCrashState ? "last game state: " + __fbCrashState + "\n" : "") + s.slice(0, 6000) + "\n\n" + fb_crash_env();
            try { console.error("FB_JS_ERROR\n" + jt); } catch (x) {}
            if (__fbCrashAllowSend("JS " + String(msg).slice(0, 200))) __fbCrashSend(jt, function () {});
            return;
        }
        fb_crash_report("ENGINE CRASH (wasm)\n" + (__fbCrashState ? "last game state: " + __fbCrashState + "\n" : "") + s.slice(0, 6000) + "\n\n" + fb_crash_env());
    };
    window.addEventListener("error", function (e) {
        var m = e.message;
        // a thrown plain object only says "Uncaught [object Object]": add its contents
        if (/\[object /.test(m) && e.error) { try { m += " " + JSON.stringify(e.error, Object.getOwnPropertyNames(e.error)).slice(0, 500); } catch (x) {} }
        __fbWasmErr(m, e.error);
    });
    window.addEventListener("unhandledrejection", function (e) {
        var r = e.reason, m;
        if (r && r.message) m = r.message;
        else if (typeof r === "string") m = r;
        else {
            try { m = JSON.stringify(r, Object.getOwnPropertyNames(Object(r))); } catch (x) { m = ""; }
            if (!m || m === "{}") m = Object.prototype.toString.call(r) + (r && r.constructor ? " " + r.constructor.name : "");
            // "[object Object]" reports are useless: add stack and own keys so the real error is visible
            if (/^\[object /.test(m) || m === "[object Object]") {
                try { if (r && r.stack) m += "\n" + r.stack; } catch (x) {}
                try { var ks = Object.keys(Object(r)); if (ks.length) m += " keys=" + ks.join(","); } catch (x) {}
            }
        }
        __fbWasmErr(m, r);
    });
} catch (x) {}

// Guard pointer lock: requesting while already locked throws "Pointer is already locked." (non-fatal, but noisy)
try {
    if (typeof Element !== "undefined" && Element.prototype.requestPointerLock && !Element.prototype.__fbPlGuard) {
        var __fbRpl = Element.prototype.requestPointerLock;
        Element.prototype.requestPointerLock = function () {
            try {
                if (document.pointerLockElement) return;
                var r = __fbRpl.apply(this, arguments);
                if (r && typeof r.catch === "function") r.catch(function () {});
                return r;
            } catch (e) { /* ignore */ }
        };
        Element.prototype.__fbPlGuard = true;
    }
} catch (e) {}
