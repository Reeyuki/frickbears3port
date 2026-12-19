var k;k||(k=typeof Module !== 'undefined' ? Module : {});k.Uj||(k.Uj=0);k.Uj++;
k.ENVIRONMENT_IS_PTHREAD||k.$ww||function(a){function b(n,p,r,u){if("object"===typeof process&&"object"===typeof process.versions&&"string"===typeof process.versions.node)require("fs").readFile(n,function(q,z){q?u(q):r(z.buffer)});else{var v=new XMLHttpRequest;v.open("GET",n,!0);v.responseType="arraybuffer";v.onprogress=function(q){var z=p;q.total&&(z=q.total);if(q.loaded){v.xi?k.mj[n].loaded=q.loaded:(v.xi=!0,k.mj||(k.mj={}),k.mj[n]={loaded:q.loaded,total:z});var B=z=q=0,J;for(J in k.mj){var R=k.mj[J];
q+=R.total;z+=R.loaded;B++}q=Math.ceil(q*k.Uj/B);k.setStatus&&k.setStatus(`Downloading data... (${z}/${q})`)}else!k.mj&&k.setStatus&&k.setStatus("Downloading data...")};v.onerror=function(){throw Error("NetworkError for: "+n);};v.onload=function(){if(200==v.status||304==v.status||206==v.status||0==v.status&&v.response)r(v.response);else throw Error(v.statusText+" : "+v.responseURL);};v.send(null)}}function c(n){console.error("package error:",n)}function d(){function n(v,q,z){this.start=v;this.end=
q;this.audio=z}function p(v){if(!v)throw"Loading data file failed."+Error().stack;if(v.constructor.name!==ArrayBuffer.name)throw"bad input to processPackageData"+Error().stack;v=new Uint8Array(v);n.prototype.Di=v;v=a.files;for(var q=0;q<v.length;++q)n.prototype.xi[v[q].filename].onload();k.removeRunDependency("datafile_runner.data")}k.FS_createPath("/","assets",!0, !0);ModuleName().FS_createPath("/assets","texgroup_renders",!0, !0);ModuleName().FS_createPath("/assets","texgroup_conceptart",!0, !0);ModuleName().FS_createPath("/assets","frickmods",!0, !0);ModuleName().FS_createPath("/assets","texgroup_buildingtextures",!0, !0);ModuleName().FS_createPath("/assets","texgroup_fbending",!0, !0);ModuleName().FS_createPath("/assets","texgroup_deathscreen",!0, !0);ModuleName().FS_createPath("/assets","texgroup_fbjumpscare",!0, !0);n.prototype={xi:{},open:function(v,q){this.name=q;this.xi[q]=this;k.addRunDependency(`fp ${this.name}`)},send:function(){},onload:function(){this.finish(this.Di.subarray(this.start,
this.end))},finish:function(v){k.FS_createDataFile(this.name,null,v,!0,!0,!0);k.removeRunDependency(`fp ${this.name}`);this.xi[this.name]=null}};for(var r=a.files,u=0;u<r.length;++u)(new n(r[u].start,r[u].end,r[u].audio||0)).open("GET",r[u].filename);k.addRunDependency("datafile_runner.data");k.Lk||(k.Lk={});k.Lk["runner.data"]={Ul:!1};h?(p(h),h=null):g=p}"object"===typeof window?window.encodeURIComponent(window.location.pathname.toString().substring(0,window.location.pathname.toString().lastIndexOf("/"))+
"/"):"undefined"===typeof process&&"undefined"!==typeof location&&encodeURIComponent(location.pathname.toString().substring(0,location.pathname.toString().lastIndexOf("/"))+"/");"function"!==typeof k.locateFilePackage||k.locateFile||(k.locateFile=k.locateFilePackage,l("warning: you defined Module.locateFilePackage, that has been renamed to Module.locateFile (using your locateFilePackage for now)"));var e=k.locateFile?k.locateFile("runner.data",""):"runner.data",f=a.remote_package_size,g=null,h=k.getPreloadedPackage?
k.getPreloadedPackage(e,f):null;h||b(e,f,function(n){g?(g(n),g=null):h=n},c);k.calledRun?d():(k.preRun||(k.preRun=[]),k.preRun.push(d))}({"files":[{"filename":"/assets/trailer_recorder.js","start":0,"end":3732,"audio":0},{"filename":"/assets/leveldata4.txt","start":3732,"end":108381,"audio":0},{"filename":"/assets/leveldata3.txt","start":108381,"end":245957,"audio":0},{"filename":"/assets/options.ini","start":245957,"end":246077,"audio":0},{"filename":"/assets/mod_fs.js","start":246077,"end":289911,"audio":0},{"filename":"/assets/leveldata2.txt","start":289911,"end":453016,"audio":0},{"filename":"/assets/leveldata5.txt","start":453016,"end":645324,"audio":0},{"filename":"/assets/leveldata1.txt","start":645324,"end":737940,"audio":0},{"filename":"/assets/frickmods/supersonic.zip","start":737940,"end":4516648,"audio":0},{"filename":"/assets/frickmods/x.zip","start":4516648,"end":6666036,"audio":0},{"filename":"/assets/frickmods/2011x.zip","start":6666036,"end":6825291,"audio":0},{"filename":"/assets/frickmods/tails.zip","start":6825291,"end":7030436,"audio":0},{"filename":"/assets/frickmods/vee.zip","start":7030436,"end":10961741,"audio":0}],"remote_package_size":10961741,"package_uuid":"4f94a5e1-7f7a-4dda-ac0a-f94693c45606"});this.doGMLCallback=function(a,b){b=JSON.stringify(b);var c=aa(b)+1,d=m(c);t(b,w,d,c);console.log("AddAsyncMethod="+g_pAddAsyncMethod+", methodToCall="+a+", stringOnWasmHeap="+d+", argsAsJSON="+b);k.dynCall("vii",g_pAddAsyncMethod,[a,d])};
this.triggerAdPrefix=function(a,b,c,d,e){var f=m(80),g=f+16,h=f+32,n=f+48,p=f+64;ba(f+0,a,16);ba(g,b,16);ba(h,c,16);ba(n,d,16);ba(p,e,16);return f};this.ModuleName=function(){return k};this.triggerAdPostfix=function(a){ca(a)};this.triggerPaymentPrefix=function(a){var b=m(16);ba(b,a,16);return b};this.triggerPaymentPostfix=function(a){ca(a)};var ea=null,fa=[],ha=null,ia=null,ja=null,ka=null,la=null;function ma(){ea&&("visible"===document.visibilityState?ea.resume():ea.suspend())}var na=void 0,oa=void 0;
this.gx_set_default_unhandled_exception_handler=function(a,b){na=a;oa=b;hasJSExceptionHandler=function(){return!0};doJSExceptionHandler=function(c){na(JSON.parse(c),oa)}};var pa=void 0;this.OGX_startDRMCheck=function(){pa&&k.dynCall("v",pa)};var qa=void 0,ra=void 0,sa=void 0,ta=void 0;this.GM_pause=function(){qa&&k.dynCall("v",qa)};this.GM_unpause=function(){ra&&k.dynCall("v",ra)};this.GM_tick=function(){sa&&k.dynCall("vd",sa,[performance.now()])};
this.GM_is_multiplayer=function(){return ta?k.dynCall("i",ta):0};var ua=void 0,wa=void 0;this.GM_get_view_status=function(){var a=void 0;if(ua){var b=k.dynCall("i",ua);a=b?x(w,b):"";a=JSON.parse(a);ca(b)}return a};this.GM_set_view_status=function(a){if(wa){a=JSON.stringify(a);var b=aa(a)+1,c=m(b);t(a,w,c,b);console.log("GM_set_view_status="+wa+", stringOnWasmHeap="+c+", argsAsJSON="+a);k.dynCall("vi",wa,[c])}};var xa=[],ya=!1,za=!1;
this.activate_clipboard=function(){!ya&&navigator.clipboard&&navigator.permissions&&!za&&(za=!0,navigator.permissions.query({name:"clipboard-read",Il:!0}).then(function(a){if("granted"==a.state||"prompt"==a.state){ya=!0;za=!1;for(a=0;a<xa.length;++a)navigator.clipboard.writeText(xa[a]);xa=[];navigator.clipboard.readText().then(b=>{""!=b&&xa.push(b)}).catch(()=>{})}}))};
this.clipboard_has_text=function(){if(!ya)return activate_clipboard(),!1;navigator.clipboard.readText().then(a=>{""!=a&&xa.push(a)}).catch(()=>{});return 0<xa.length};this.clipboard_get_text=function(){var a="";ya?0<xa.length&&(a=xa.pop()):activate_clipboard();return a};this.clipboard_set_text=function(a){ya?navigator.clipboard&&navigator.clipboard.writeText(a):(activate_clipboard(),xa.push(a))};var Aa={},Ba={},Ca="";
this.__gx_cache_file=function(a){if(window.oprt&&window.oprt.gameFiles){var b=window.origin+"/"+a.name,c=new URLSearchParams(window.location.search);const d=c.get("game"),e=c.get("track");c=c.get("release");null!=d&&null!=e&&null!=c&&(b=window.location.origin+"/"+d+"/"+e+"/"+c+"/"+a.name);console.log("__gx_cache_file for "+b);b=new Request(b);let f=a.name+":"+a.md5;window.oprt.gameFiles.fetchAndCache(f,Ca,b).then(g=>{g.arrayBuffer().then(function(){console.log("fetchAndCache complete for file:id "+
f);Ba[a.name]={name:a.name,md5:a.md5,fileId:f,version:Ca}})})}return Promise.resolve()};this.__gx_check_cache=function(a,b){var c=void 0!=Ba[a];b&&console.log("__gx_check_cache for "+a+" cached files "+JSON.stringify(Ba)+" manifest files "+JSON.stringify(Aa));!c&&void 0!=Aa[a]&&b&&this.__gx_cache_file(Aa[a]);return c};
this.__gx_prepare_cache=function(a){Ca=a;return new Promise(function(b,c){if(window.oprt&&window.oprt.gameFiles){let e=manifestFiles().split(";");var d=manifestFilesMD5();window.oprt.gameFiles.keys().then(f=>{console.log("current cache entries are "+JSON.stringify(f));var g={};let h=[];for(var n=0;n<f.length;++n){var p=f[n],r=p.fileId,u="",v=r.indexOf(":");0<=v&&(u=r.substring(v+1),r=r.substring(0,v));v=e.indexOf(r);console.log("considering file "+r+" for deleting, indexOf is "+v+" cached MD5 is "+
u+" manifest md5 is "+(0>v?" not present":d[v]));0>v||d[v]!=u?h.push(window.oprt.gameFiles.delete(p.fileId,p.version)):g[r]={name:r,md5:u,fileId:p.fileId,version:p.version}}console.log("current cache files are "+JSON.stringify(g));Ba=g;f={};for(n=0;n<e.length;++n)f[e[n]]={name:e[n],md5:d[n]};Aa=f;void 0==Ba["game.unx"]?(console.log("caching game.unx"),this.__gx_cache_file(Aa["game.unx"]).then(()=>{b({cachedFiles:Ba,allFiles:e})})):b({cachedFiles:Ba,allFiles:e})}).catch(f=>{c(Error("error trying to enumerate cache keys - "+
JSON.stringify(f)))})}else c(Error("unable to cache, API not found"))})};this.__gx_async_wget2=function(a,b,c,d,e,f,g){window.oprt&&window.oprt.gameFiles&&(a=Ba[a],a=window.oprt.gameFiles.match(a.fileId,a.version),a.catch(()=>{k.dynCall("vi",g,[d])}),a.then(h=>h.arrayBuffer()).then(h=>{h=new Uint8Array(h);var n=m(h.length);w.set(h,n);f&&k.dynCall("viiii",f,[4294967295,d,n,h.length]);e&&e(n)}))};var Da={},Ea={};this.g_stackEXTEnv=[];var Fa=void 0;
this.__js_override_script_function=function(a,b){Da[a]=b;if(Fa){b=aa(a)+1;var c=m(b);t(a,w,c,b);k.dynCall("vpi",Fa,[c,1]);ca(c)}};this.__js_remove_override_script_function=function(a){Da[a]=void 0;if(Fa){var b=aa(a)+1,c=m(b);t(a,w,c,b);k.dynCall("vpi",Fa,[c,0]);ca(c)}};this.__call_override_script_function=function(a,b,c,d){var e="undefined";void 0!==Da[a]&&(d=void 0!=d&&""!=d?JSON.parse(d):[],d.unshift(c),d.unshift(b),a=Da[a].apply(null,d),e=void 0!=a?JSON.stringify(a):"undefined");return e};
var Ga=void 0,Ha=void 0,Ia=void 0,Ja=void 0,Ka=void 0,La=void 0;this.__js_call_gml=function(a,b,c,d,e){var f=Array.prototype.slice.call(arguments,5);f=JSON.stringify(f);f=y(f);var g=k.dynCall("pipppp",Ia,[a,c,d,e,f]),h=g?x(w,g):"";h=JSON.parse(h);ca(g);ca(f);return h};this.__js_call_var=function(a,b,c,d){b=(a=k.dynCall("pipp",Ka,[a,c,d]))?x(w,a):"";b=JSON.parse(b);ca(a);return b};
this.__js_call_varSet=function(a,b,c){var d=Array.prototype.slice.call(arguments,3);d=JSON.stringify(d);d=y(d);return k.dynCall("iippp",La,[a,c,0,d])};
this.__js_get_gml=function(){if(void 0==Ga&&(Ga={},Ha)){var a=k.dynCall("iipp",Ha,[-1,0,0]),b=k.dynCall("iipp",Ha,[-2,0,0]),c=k.dynCall("iippp",Ja,[-1,0,0,0]),d=m(12),e=d+4,f=d+8;for(let p=0;p<a;p++){k.dynCall("iipp",Ha,[p,d,e]);var g=k.getValue(d,"*"),h=g?x(w,g):"",n=k.getValue(e,"*");Ga[h]=this.__js_call_gml.bind(this,p,h,n);ca(g)}for(a=0;a<b;a++)k.dynCall("iipp",Ha,[a+1E5,d,e]),h=(g=k.getValue(d,"*"))?x(w,g):"",n=k.getValue(e,"*"),Ga[h]=this.__js_call_gml.bind(this,a+1E5,h,n),ca(g);for(a=0;a<c;a++)k.dynCall("iippp",
Ja,[a,d,e,f]),h=(g=k.getValue(d,"*"))?x(w,g):"",b=k.getValue(e,"*"),n=k.getValue(f,"*"),0!=b&&0!=n?Object.defineProperty(Ga,h,{get:this.__js_call_var.bind(this,a,h,b),set:this.__js_call_varSet.bind(this,a,h,n)}):0!=b?Object.defineProperty(Ga,h,{get:this.__js_call_var.bind(this,a,h,b)}):0!=n&&Object.defineProperty(Ga,h,{set:this.__js_call_varSet.bind(this,a,h,n)}),ca(g);ca(d)}return Ga};
GXMFS={Zi:{},Fi:function(a){return A.Fi.apply(null,arguments)},kk:(a,b,c)=>{GXMFS.Vj(a,(d,e)=>{if(d)return c(d);GXMFS.Wj(a,(f,g)=>{if(f)return c(f);GXMFS.dk(b?g:e,b?e:g,c)})})},tl:()=>{GXMFS.Zi={}},fl:(a,b)=>{var c=GXMFS.Zi[a];c||(c=window.oprt.gameStorage.open(a),GXMFS.Zi[a]=c);return b(null,c)},Vj:(a,b)=>{function c(h){return"."!==h&&".."!==h}function d(h){return n=>Ma(h+"/"+n)}var e={};for(a=Na(a.bj).filter(c).map(d(a.bj));a.length;){var f=a.pop();try{var g=Oa(f)}catch(h){return b(h)}C(g.mode)&&
a.push.apply(a,Na(f).filter(c).map(d(f)));e[f]={timestamp:g.mtime}}return b(null,{type:"local",entries:e})},Wj:(a,b)=>{GXMFS.fl(a.bj,(c,d)=>{if(c)return b(c);d.list().then(e=>{b(null,{type:"remote",storage:d,entries:e})}).catch(b)})},Yj:(a,b)=>{try{var c=Pa(a).node;var d=Oa(a)}catch(e){return b(e)}return C(d.mode)?b(null,{timestamp:d.mtime,mode:d.mode}):32768===(d.mode&61440)?(c.zi=Qa(c),b(null,{timestamp:d.mtime,mode:d.mode,contents:c.zi})):b(Error("node type not supported"))},ik:(a,b,c)=>{try{if(C(b.mode))Ra(a,
b.mode);else if(32768===(b.mode&61440))Sa(a,b.contents);else return c(Error("node type not supported"));Ta(a,b.mode);Ua(a,b.timestamp,b.timestamp)}catch(d){return c(d)}c(null)},fk:(a,b)=>{try{var c=Oa(a);C(c.mode)?Va(a):32768===(c.mode&61440)&&Wa(a)}catch(d){return b(d)}b(null)},Zj:(a,b,c)=>{a.get(b).then(d=>{c(null,d)}).catch(c)},jk:(a,b,c,d)=>{a.put(c,b).then(()=>{d(null)}).catch(d)},gk:(a,b,c)=>{a.delete(b).then(()=>{c(null)}).catch(c)},dk:(a,b,c)=>{function d(p){e--;if(p&&!h)return h=!0,console.error("Reconcile failed"),
c(p);if(0===e&&!h)return console.info("Reconcile finished successfully"),c(null)}console.info("Starting reconcile");var e=0,f=[];Object.keys(a.entries).forEach(function(p){var r=a.entries[p],u=b.entries[p];u&&r.timestamp.getTime()==u.timestamp.getTime()||(f.push(p),e++)});console.debug(`${f.length} entries to create/update on the ${"local"===b.type?"local filesystem":"remote filesystem"}`);var g=[];Object.keys(b.entries).forEach(function(p){a.entries[p]||(g.push(p),e++)});console.debug(`${g.length} entries to remove from the ${"local"===
b.type?"local filesystem":"remote filesystem"}`);if(0==e)return c(null);var h=!1,n="remote"===a.type?a.storage:b.storage;f.sort().forEach(p=>{"local"===b.type?GXMFS.Zj(n,p,(r,u)=>{if(r)return d(r);GXMFS.ik(p,u,d)}):GXMFS.Yj(p,(r,u)=>{if(r)return d(r);GXMFS.jk(n,p,u,d)})});g.sort().reverse().forEach(p=>{"local"===b.type?GXMFS.fk(p,d):GXMFS.gk(n,p,d)})}};
var Xa=Object.assign({},k),Ya=[],Za="./this.program",$a=(a,b)=>{throw b;},ab="object"==typeof window,bb="function"==typeof importScripts,cb="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,db="",eb,fb,gb;
if(cb){var fs=require("fs"),hb=require("path");db=bb?hb.dirname(db)+"/":__dirname+"/";eb=(a,b)=>{a=ib(a)?new URL(a):hb.normalize(a);return fs.readFileSync(a,b?void 0:"utf8")};gb=a=>{a=eb(a,!0);a.buffer||(a=new Uint8Array(a));return a};fb=(a,b,c,d=!0)=>{a=ib(a)?new URL(a):hb.normalize(a);fs.readFile(a,d?void 0:"utf8",(e,f)=>{e?c(e):b(d?f.buffer:f)})};!k.thisProgram&&1<process.argv.length&&(Za=process.argv[1].replace(/\\/g,"/"));Ya=process.argv.slice(2);"undefined"!=typeof module&&(module.exports=k);
process.on("uncaughtException",a=>{if(!("unwind"===a||a instanceof jb||a.context instanceof jb))throw a;});$a=(a,b)=>{process.exitCode=a;throw b;};k.inspect=()=>"[Emscripten Module object]"}else if(ab||bb)bb?db=self.location.href:"undefined"!=typeof document&&document.currentScript&&(db=document.currentScript.src),db=0!==db.indexOf("blob:")?db.substr(0,db.replace(/[?#].*/,"").lastIndexOf("/")+1):"",eb=a=>{var b=new XMLHttpRequest;b.open("GET",a,!1);b.send(null);return b.responseText},bb&&(gb=a=>{var b=
new XMLHttpRequest;b.open("GET",a,!1);b.responseType="arraybuffer";b.send(null);return new Uint8Array(b.response)}),fb=(a,b,c)=>{var d=new XMLHttpRequest;d.open("GET",a,!0);d.responseType="arraybuffer";d.onload=()=>{200==d.status||0==d.status&&d.response?b(d.response):c()};d.onerror=c;d.send(null)};var kb=k.print||console.log.bind(console),l=k.printErr||console.error.bind(console);Object.assign(k,Xa);Xa=null;k.arguments&&(Ya=k.arguments);k.thisProgram&&(Za=k.thisProgram);k.quit&&($a=k.quit);var lb;
k.wasmBinary&&(lb=k.wasmBinary);"object"!=typeof WebAssembly&&mb("no native wasm support detected");var nb,ob=!1,pb,D,w,qb,rb,E,G,H,sb;function tb(){var a=nb.buffer;k.HEAP8=D=new Int8Array(a);k.HEAP16=qb=new Int16Array(a);k.HEAPU8=w=new Uint8Array(a);k.HEAPU16=rb=new Uint16Array(a);k.HEAP32=E=new Int32Array(a);k.HEAPU32=G=new Uint32Array(a);k.HEAPF32=H=new Float32Array(a);k.HEAPF64=sb=new Float64Array(a)}var ub=[],vb=[],wb=[],xb=[],yb=[],zb=!1;function Ab(){var a=k.preRun.shift();ub.unshift(a)}
var Bb=0,Cb=null,Db=null;function Eb(){Bb++;k.monitorRunDependencies&&k.monitorRunDependencies(Bb)}function Fb(){Bb--;k.monitorRunDependencies&&k.monitorRunDependencies(Bb);if(0==Bb&&(null!==Cb&&(clearInterval(Cb),Cb=null),Db)){var a=Db;Db=null;a()}}function mb(a){if(k.onAbort)k.onAbort(a);a="Aborted("+a+")";l(a);ob=!0;pb=1;a+=". Build with -sASSERTIONS for more info.";zb&&Gb();throw new WebAssembly.RuntimeError(a);}
var Hb=a=>a.startsWith("data:application/octet-stream;base64,"),ib=a=>a.startsWith("file://"),Ib;Ib="runner.wasm";if(!Hb(Ib)){var Jb=Ib;Ib=k.locateFile?k.locateFile(Jb,db):db+Jb}function Kb(a){if(a==Ib&&lb)return new Uint8Array(lb);if(gb)return gb(a);throw"both async and sync fetching of the wasm failed";}
function Lb(a){if(!lb&&(ab||bb)){if("function"==typeof fetch&&!ib(a))return fetch(a,{credentials:"same-origin"}).then(b=>{if(!b.ok)throw"failed to load wasm binary file at '"+a+"'";return b.arrayBuffer()}).catch(()=>Kb(a));if(fb)return new Promise((b,c)=>{fb(a,d=>b(new Uint8Array(d)),c)})}return Promise.resolve().then(()=>Kb(a))}function Mb(a,b,c){return Lb(a).then(d=>WebAssembly.instantiate(d,b)).then(d=>d).then(c,d=>{l(`failed to asynchronously prepare wasm: ${d}`);mb(d)})}
function Nb(a,b){var c=Ib;lb||"function"!=typeof WebAssembly.instantiateStreaming||Hb(c)||ib(c)||cb||"function"!=typeof fetch?Mb(c,a,b):fetch(c,{credentials:"same-origin"}).then(d=>WebAssembly.instantiateStreaming(d,a).then(b,function(e){l(`wasm streaming compile failed: ${e}`);l("falling back to ArrayBuffer instantiation");return Mb(c,a,b)}))}
var I,K,Wb={1512708:(a,b,c,d)=>{a=__call_override_script_function(a?x(w,a):"",b,c,d?x(w,d):"");return y(a)},1512830:()=>hasJSExceptionHandler(),1512895:a=>{doJSExceptionHandler(a?x(w,a):"")},1512939:a=>{window.parent.postMessage(a?x(w,a):"","*")},1512993:()=>document.querySelector("canvas").getBoundingClientRect().left,1513113:()=>document.querySelector("canvas").getBoundingClientRect().top,1513232:()=>{var a=document.querySelector("canvas").getBoundingClientRect();return a.right-a.left},1513365:()=>
{var a=document.querySelector("canvas").getBoundingClientRect();return a.bottom-a.top},1513498:a=>{"function"==typeof wallpaper_init_config_controls&&wallpaper_init_config_controls(JSON.parse(a?x(w,a):""))},1513625:a=>{"function"==typeof wallpaper_init_subscriptions&&wallpaper_init_subscriptions(JSON.parse(a?x(w,a):""))},1513748:a=>{alert(a?x(w,a):"")},1513778:a=>{alert(a?x(w,a):"")},1513807:()=>clipboard_has_text(),1513855:()=>{var a=clipboard_get_text(),b=aa(a)+1,c=m(b);t(a,w,c,b+1);return c},1514031:a=>
{clipboard_set_text(a?x(w,a):"")},1514074:()=>{var a=-1;window.matchMedia("(orientation:portrait)").matches?a=1:window.matchMedia("(orientation:landscape)").matches&&(a=0);return a},1514252:a=>{a=window.open(a?x(w,a):"","_blank");null!=a&&a.focus()},1514337:()=>y(navigator.userAgent.toString()),1514412:()=>y(window.location.href),1514462:()=>y(window.location.host),1514512:()=>y(window.location.protocol),1514566:()=>y(window.location.pathname),1514620:()=>{var a=new URLSearchParams(window.location.search),
b={};for(const [c,d]of a.entries())b[c]=d;return y(JSON.stringify(b))},1514795:()=>{var a=document.querySelector("canvas");null!=a.xi&&(a.xi.pause(),a.xi.removeAttribute("src"),a.xi.load(),console.log("Closing video player"),a.xi.remove(),a.xi=null)},1515113:(a,b,c)=>{var d=document.querySelector("canvas");if(null!=d.zj)return b=d.zj.getImageData(0,0,b,c),b=new Uint8Array(b.data.buffer),D.set(b,a),1;console.log("Not rendering video as context is null");return 0},1515450:()=>{var a=document.querySelector("canvas");
return null!=a.xi?a.xi.videoWidth:0},1515597:()=>{var a=document.querySelector("canvas");return null!=a.xi?a.xi.videoHeight:0},1515745:()=>{var a=document.querySelector("canvas");return null==a.xi||a.xi.ended?-1:0},1515900:a=>{var b=document.querySelector("canvas");null!=b.xi&&(b.xi.volume=a)},1516033:(a,b,c,d,e)=>{a=w.slice(a,a+b);e=e?x(w,e):"";e=new File([a],e,{type:"image/png"});c=c?x(w,c):"";d=d?x(w,d):"";a={};a.files=[e];a.title=c;a.text=d;const f={qk:k.cwrap("wasm_share_success_callback","",
"")},g={yj:k.cwrap("wasm_share_error_callback","","")};navigator.canShare&&navigator.canShare(a)?navigator.share(a).then(function(){console.log("share success");f.qk()}).catch(function(h){h=h.message||"Share failed";console.log("share failed "+h);g.yj(h)}):(console.log("share not supported"),g.yj("Share not supported"))},1516992:(a,b,c)=>{a=a?x(w,a):"";b=b?x(w,b):"";c=c?x(w,c):"";var d={};d.url=a;d.title=b;d.text=c;const e={qk:k.cwrap("wasm_share_success_callback","","")},f={yj:k.cwrap("wasm_share_error_callback",
"","")};navigator.canShare&&navigator.canShare(d)?navigator.share(d).then(function(){console.log("share success");e.qk()}).catch(function(g){g=g.message||"Share failed";console.log("share failed "+g);f.yj(g)}):(console.log("share not supported"),f.yj("Share not supported"))},1517828:a=>{function b(){function h(){const r=document.querySelector("canvas").xi;null!=r&&(r.muted=!1)}console.log("Adding unmute listener");var n="mousedown",p="mouseup";"ontouchstart"in window&&(n="touchstart",p="touchend");
if(window.PointerEvent||window.navigator.pointerEnabled||window.navigator.msPointerEnabled)n="pointerdown",p="pointerup";document.body.addEventListener(n,h,{once:!0});document.body.addEventListener(p,h,{once:!0});console.log("Done unmute listener")}const c=()=>{var h=document.querySelector("canvas");null!==h.xi&&(null==h.Oi?(h.Oi=document.createElement("canvas"),h.Oi.style.cssText="position:fixed; top:1px; left:1px; width:1px; height:1px",h.Oi.width=h.xi.videoWidth,h.Oi.height=h.xi.videoHeight,document.body.appendChild(h.Oi),
h.zj=h.Oi.getContext("2d",{alpha:!1,Jl:!1,powerPreference:"low-power",desynchronized:!0,preserveDrawingBuffer:!0})):(h.xi.videoWidth!=h.Oi.width&&(h.Oi.width=h.xi.videoWidth),h.Oi.height!=h.xi.videoHeight&&(h.Oi.height=h.xi.videoHeight)),null!=h.xi&&null!=h.zj?h.zj.drawImage(h.xi,0,0):console.log("player or context is null not drawing video"),null!=h.xi?null!=h.xi.src?h.xi.requestVideoFrameCallback(c):console.log("stopping video player callback check"):console.log("Not requesting callback as videoplayer is null"))};
var d=document.querySelector("canvas");null==d.xi?d.xi=document.createElement("video"):(d.xi.remove(),d.xi=document.createElement("video"),d.xi.pause());a=a?x(w,a):"";var e=void 0;try{e=JSON.parse(a)}catch{}console.log("using srcpath:"+a);void 0!==e?"mediaDevices"in navigator&&"getUserMedia"in navigator.mediaDevices?(console.log("getUserMedia supported"),navigator.mediaDevices.getUserMedia(e).then(h=>{console.log("getUserMedia completed");d.xi.srcObject=h;d.xi.requestVideoFrameCallback(c)}).catch(h=>
{console.error("Error accessing the camera: ",h)})):console.log("no getUserMedia support in this browser"):(console.log("Failed to parse json, presuming it's a path:"+a),d.xi.muted=!1,a=a.toLowerCase(),a=a.replace(/ /g,"_"),console.log("Converted path to:"+a),d.xi.src=a,d.xi.requestVideoFrameCallback(c),d.xi.load());const f={Cl:k.cwrap("video_playback_ended","","")},g={Dl:k.cwrap("video_playback_started","","")};console.log("About to add ended callback");d.xi.addEventListener("ended",function(){f.Cl()});
console.log("About to add playing callback");d.xi.addEventListener("playing",function(){console.log("Video playing event called");g.Dl()},!0);a=d.xi.play();void 0!==a&&a.then(()=>{}).catch(()=>{console.log("video_open failed. User must interact with the page before video with audio can be played. Attempting to play the video muted");d.xi.muted=!0;d.xi.play();b()})},1522392:()=>{var a=document.querySelector("canvas");null!=a.xi&&a.xi.pause()},1522523:()=>{var a=document.querySelector("canvas");null!=
a.xi&&a.xi.play()},1522653:a=>{var b=document.querySelector("canvas");null!=b.xi&&(b.xi.loop=.5<a?!0:!1)},1522846:a=>{var b=document.querySelector("canvas");null!=b.xi&&(b.xi.currentTime=a)},1522986:()=>{var a=document.querySelector("canvas");return null==a.xi||isNaN(a.xi.duration)?0:a.xi.duration},1523181:()=>{var a=document.querySelector("canvas");return null!=a.xi?a.xi.currentTime:0},1523333:()=>{var a=document.querySelector("canvas");return null!=a.xi?a.xi.ended?0:a.xi.paused?3:a.xi.readyState<
a.xi.HAVE_CURRENT_DATA?1:2:0},1523853:()=>{var a=document.querySelector("canvas");return null!=a.xi?a.xi.loop:0},1523998:()=>{var a=document.querySelector("canvas");return null!=a.xi?a.xi.volume:0},1524145:(a,b,c,d)=>{var e=document.querySelector("canvas");if(MediaRecorder.isTypeSupported("video/webm;codecs=vp9")){console.log("CheckMediaRecorder::vp9 supported");var f={mimeType:"video/webm; codecs=vp9"}}else MediaRecorder.isTypeSupported("video/webm;codecs=vp8")?(f={mimeType:"video/webm; codecs=vp8"},
console.log("CheckMediaRecorder::vp8 supported")):console.log("CheckMediaRecorder::No vp8 or vp9 support");e.rk=e.captureStream(c);e.rk.getVideoTracks().find(g=>g.enabled);null==e.Ui&&(e.Ui=document.createElement("canvas"),e.Ui.style.cssText="position:fixed; top:1px; left:1px; width:1px; height:1px",e.Ui.width=a,e.Ui.height=b,document.body.appendChild(e.Ui),console.log("Game Canvas width:"+e.width+" height:"+e.height),e.Pk=e.Ui.getContext("2d",{alpha:!1,desynchronized:!0,antialias:!0,powerPreference:"low-power",
preserveDrawingBuffer:!0}),e.dj=document.createElement("video"),e.dj.autoplay=!0,e.dj.Gl=!0,e.dj.muted=!0,e.dj.style.cssText="position:fixed;top:1px;left:1px;width:1px;height:1px",document.body.appendChild(e.dj),e.dj.srcObject=e.rk,a=e.Ui.captureStream(c),0<d&&(d=ea.createMediaStreamDestination().stream.getAudioTracks().find(g=>g.enabled),a.addTrack(d)),f=new MediaRecorder(a,f),e.Xi=[],f.ondataavailable=function(g){e.Xi.push(g.data)},e.Di=f);null==e.Oj&&(e.Oj=setInterval(()=>e.Pk.drawImage(e.dj,0,
0,e.width,e.height,0,0,e.Ui.width,e.Ui.height),1E3/c));e.Di&&"recording"!=e.Di.state&&e.Di.start()},1526641:a=>{var b=document.querySelector("canvas");if(b.Di&&("recording"==b.Di.state||"paused"==b.Di.state)){var c=a?x(w,a):"";b.Di.onstop=function(){var d=new Blob(b.Xi,{type:"video/webm"});b.Xi=[];clearInterval(b.Oj);b.Oj=null;const e={bk:k.cwrap("post_video_upload_callback","",["string"])};if(c.startsWith("http"))fetch(c,{method:"PUT",body:d}).then(()=>{e.bk("upload completed")}).catch(g=>{e.bk("Error uploading: "+
g)});else if(""!=c){d=URL.createObjectURL(d);var f=document.createElement("a");document.body.appendChild(f);f.style="display: none";f.href=d;f.download=c;f.click();window.URL.revokeObjectURL(d);e.bk("filesaved")}};b.Di.stop();console.log("saving chunks to movie")}},1527785:()=>{var a=document.querySelector("canvas");a.Di&&"recording"==a.Di.state&&a.Di.pause()},1527955:()=>{var a=document.querySelector("canvas");a.Di&&"paused"==a.Di.state&&a.Di.resume()},1528123:(a,b,c,d,e,f)=>{triggerAd(a?x(w,a):
"",b,c,d,e,f)},1528176:(a,b)=>{triggerPayment(a?x(w,a):"",b)},1528218:()=>{Ob(!0,function(){Pb("GXC_FSSyncCompleted","void")})},1528293:()=>{var a=640;"number"==typeof window.innerWidth?a=window.innerWidth*window.devicePixelRatio:document.documentElement&&document.documentElement.clientWidth?a=document.documentElement.clientWidth:document.body&&document.body.clientWidth&&(a=document.body.clientWidth);return a},1528625:()=>{var a=void 0;"number"==typeof window.innerHeight?a=window.innerHeight*window.devicePixelRatio:
document.documentElement&&document.documentElement.clientHeight?a=document.documentElement.clientHeight:document.body&&document.body.clientHeight&&(a=document.body.clientHeight);if(void 0===a)return 480;var b=document.querySelector(".output-button");null!=b&&(a-=b.offsetHeight+16);return a},1529119:(a,b,c,d)=>{var e=-1;if(void 0!=window.oprt){var f=window.oprt.unlockOrientation,g=window.oprt.lockPortraitOrientation,h=window.oprt.lockLandscapeOrientation;a=(a?1:0)|(b?2:0)|(c?4:0);a|=d?8:0;15!=(a&15)&&
0!=a||void 0==f||"function"!=typeof f||(f(),console.log("unlocking all orientations"));0!=(a&5)&&void 0!=h&&"function"==typeof h?(h(),console.log("Locking to Landscape"),e=0):0!=(a&10)&&void 0!=g&&"function"==typeof g&&(g(),console.log("Locking to Portrait"),e=0)}return e},1530107:()=>y(navigator.language),1530155:()=>y(navigator.language),1530203:()=>y(window.location.hostname),1530272:a=>{a?void 0!=window.oprt&&void 0!=window.oprt.enterFullscreen?(console.log("enterFullscreen"),window.oprt.enterFullscreen()):
(console.log("canvas requesting enterFullscreen"),a=document.querySelector("canvas"),void 0!=a.requestFullscreen?a.requestFullscreen({navigationUI:"hide"}):void 0!=a.webkitRequestFullscreen?a.webkitRequestFullscreen():a.mozRequestFullScreen&&a.mozRequestFullScreen()):void 0!=window.oprt&&void 0!=window.oprt.exitFullscreen?(console.log("exitFullscreen"),window.oprt.exitFullscreen()):(console.log("exitFullscreen via document"),void 0!=document.exitFullscreen?document.exitFullscreen():void 0!=document.webkitExitFullscreen?
document.webkitExitFullscreen():void 0!=document.mozCancelFullScreen&&document.mozCancelFullScreen())},1531230:()=>screen.width,1531255:()=>screen.height,1531281:(a,b)=>{this.onGameSetWindowSize&&onGameSetWindowSize(a,b)},1531350:a=>{document.title=a?x(w,a):""},1531389:(a,b)=>{this.onGameSetWindowSize&&onGameSetWindowSize(a,b)},1531458:a=>{document.querySelector("canvas").style.cursor=a?x(w,a):""},1531557:a=>{a=a?x(w,a):"";Ea[a]=globalThis[a]},1531628:function(a,b,c,d){var e="undefined";a=a?x(w,a):
"";void 0!==Ea[a]&&(globalThis.g_stackEXTEnv.push({self:c,other:d}),b=b?x(w,b):"",b=void 0!=b&&""!=b?JSON.parse(b):[],a=Ea[a].apply(null,b),e=void 0!=a?JSON.stringify(a):"undefined",globalThis.g_stackEXTEnv.pop());return y(e)},1532103:()=>{var a=document.getElementById("canvas").getContext("webgl"),b=a.getExtension("WEBGL_compressed_texture_astc");null==b&&console.log("Failed to get WEBGL_compressed_texture_astc extension.");b=a.getExtension("WEBGL_compressed_texture_s3tc");null==b&&console.log("Failed to get WEBGL_compressed_texture_s3tc extension.");
b=a.getExtension("WEBGL_compressed_texture_s3tc_srgb");null==b&&console.log("Failed to get WEBGL_compressed_texture_s3tc_srgb extension.")},1532696:()=>screen.width,1532721:()=>screen.height,1532747:()=>screen.width,1532772:()=>screen.height,1532798:()=>{var a=document.getElementById("canvas");const b=a.style.visibility;a.style.visibility="hidden";a.offsetHeight;a.style.visibility=b},1533036:(a,b)=>{g_pWadLoadCallback&&g_pWadLoadCallback(a,b)},1533096:()=>{var a=manifestFiles(),b=aa(a)+1,c=m(b);t(a,
w,c,b);return c},1533252:a=>__gx_check_cache(a?x(w,a):"",!0)?1:0,1533314:(a,b,c,d,e,f,g,h)=>{__gx_async_wget2(a?x(w,a):"",b?x(w,b):"",c?x(w,c):"",d,e,f,g,h)},1533411:()=>{(function(){function a(){try{console.log("Requesting permission"),DeviceMotionEvent&&"function"===typeof DeviceMotionEvent.requestPermission?DeviceMotionEvent.requestPermission().then(e=>{({Ij:k.cwrap("on_request_permission_callback","",["string","string"])}).Ij(e,"DeviceMotion")}):b.Ij("Permission unknown","DeviceMotion")}catch(e){b.Ij("Permission unknown",
"DeviceMotion")}}const b={Ij:k.cwrap("on_request_permission_callback","",["string","string"])};var c="mousedown",d="mouseup";"ontouchstart"in window&&(c="touchstart",d="touchend");if(window.PointerEvent||window.navigator.pointerEnabled||window.navigator.msPointerEnabled)c="pointerdown",d="pointerup";document.body.addEventListener(c,a,{once:!0});document.body.addEventListener(d,a,{once:!0})})()},1534667:a=>{setAddAsyncMethod(a)},1534694:(a,b,c,d)=>{__gx_prepare_cache(c?x(w,c):"").then(e=>{console.log("Prepare cache completed"+
JSON.stringify(e));k.dynCall("vi",a,[b])}).catch(e=>{console.log("Prepare cache error "+e);k.dynCall("vi",a,[d])})},1534974:()=>{window.onerror=function(a){if(a.includes("ResizeObserver"))return!1;alert("Error occured: "+a);return!0};window.addEventListener("deviceorientation",function(a){({rl:k.cwrap("on_orientation_update_callback","",["float","float","float"])}).rl(a.alpha,a.beta,a.gamma)},!0);window.addEventListener("message",a=>{const b={Jk:k.cwrap("on_post_message_callback","",["string","string"])};
"string"===typeof a.data||a.data instanceof String?b.Jk(a.data,a.origin):b.Jk(JSON.stringify(a.data),a.origin)});window.parent.postMessage("gm_post_message_listener_setup_complete","*")},1535869:a=>__gx_check_cache(a?x(w,a):"",!1)?1:0,1535930:(a,b)=>{g_pWadLoadCallback&&g_pWadLoadCallback(a,b)},1535990:a=>{window.location.replace(a?x(w,a):"")},1536037:()=>{this.onFirstFrameRendered&&onFirstFrameRendered()},1536100:(a,b)=>{this.chrome&&this.chrome.runtime&&chrome.runtime.sendMessage(a?x(w,a):"",{command:b?
x(w,b):""})},1536237:(a,b,c,d,e)=>{function f(h){if(h.hash){var n=0;(new Uint8Array(h.hash)).every(p=>{n=n+p&255;return!0});g.Qk(n,b)}}const g={Qk:k.cwrap("YYSum","",["number","number"])};this.chrome&&this.chrome.runtime&&(e=w.subarray(e,e+20),a=a?x(w,a):"",chrome.runtime.sendMessage(c?x(w,c):"",{command:d?x(w,d):"",randomString:a,hash:e},f))},1536797:()=>window.matchMedia("(any-hover: none)").matches||window.matchMedia("(any-hover: hover) and (pointer: coarse)").matches||"undefined"!=typeof window.oprt,
1536970:(a,b,c,d,e,f,g)=>{qa=a;ra=b;ua=c;wa=d;sa=e;ta=f;pa=g},1537133:(a,b,c,d,e,f)=>{Fa=a;Ha=b;Ia=c;Ja=d;Ka=e;La=f},1537288:(a,b)=>{a=prompt(a?x(w,a):"",b?x(w,b):"");b=aa(a)+1;var c=m(b);t(a,w,c,b+1);return c},1537484:a=>confirm(a?x(w,a):"")?1:0,1537531:(a,b)=>{a=prompt(a?x(w,a):"",b?x(w,b):"");b=1;a?b+=aa(a):a="";var c=m(b);t(a,w,c,b+1);return c},1537762:a=>confirm(a?x(w,a):"")?1:0,1537809:a=>{alert(a?x(w,a):"")},1537839:()=>{Qb("/_savedata");window.oprt&&window.oprt.gameStorage?Rb(GXMFS,"/_savedata"):
Rb(L,"/_savedata");Ob(!0,function(){Pb("FSSyncCompleted","void")})},1538061:()=>{Ob(!1,function(){})},1538099:()=>{Ob(!1,function(){})},1538136:()=>{Ob(!1,function(){})},1538174:()=>{ea=new AudioContext;document.addEventListener("visibilitychange",ma)},1538296:()=>{ea.close().then(function(){ea=null;document.removeEventListener("visibilitychange",ma)})},1538455:()=>{function a(){ea.resume().then(function(){document.body.removeEventListener(b,a);document.body.removeEventListener(c,a)})}let b="mousedown",
c="mouseup";"ontouchstart"in window&&(b="touchstart",c="touchend");if(window.PointerEvent||window.navigator.pointerEnabled||window.navigator.msPointerEnabled)b="pointerdown",c="pointerup";document.body.addEventListener(b,a);document.body.addEventListener(c,a)},1539159:()=>{ea.suspend()},1539192:()=>null!=ea,1539232:()=>{if(null==ea)return 4;switch(ea.state){case "suspended":return 0;case "running":return 1;case "closed":return 2;case "interrupted":return 3}},1539426:()=>null==ea?0:ea.currentTime,
1539504:()=>null==ea?0:ea.sampleRate,1539581:()=>null==ea?0:ea.destination.channelCount,1539670:(a,b,c,d,e,f)=>{e=ea.createBuffer(b,d,e);for(let g=0;g<b;++g){const h=e.getChannelData(g);for(let n=0;n<d;++n)h[n]=Sb(a+c*(g+n*b),"float")}a=ea.createBufferSource();a.buffer=e;a.connect(ea.destination);a.start(f);return f+e.duration},1540316:a=>{navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&navigator.mediaDevices.getUserMedia({audio:!0}).then(b=>{const c=d=>{d=d.getAudioTracks();if(0<d.length)return d[0].getSettings().channelCount};
ia=b;ja=new AudioContext({sampleRate:a});ja.audioWorklet.addModule("audio-worklet.js").then(()=>{ka=new AudioWorkletNode(ja,"audio-worklet");ka.port.onmessage=e=>{fa.push(e.data)};ha=new MediaStreamAudioSourceNode(ja,{mediaStream:b});const d=c(b);1<d?(la=new ChannelMergerNode(ja,{numberOfInputs:d}),ha.connect(la),la.connect(ka)):ha.connect(ka);ja.resume()}).catch(d=>{console.error(d);ia&&ia.getTracks().forEach(e=>{e.stop()});la=ha=ka=ia=ja=null})}).catch(b=>{console.error(b)})},1542093:()=>{fa=[];
ia.getTracks().forEach(a=>{a.stop()});ka.port.postMessage(!0);ha.disconnect();ha=null;null!=la&&(la.disconnect(),la=null);ka.disconnect();ka=null;ja.close().then(()=>{ja=null}).catch(a=>{console.error(a)})},1542685:(a,b,c)=>{b/=c;for(let d=0;d<b;++d){const e=fa.shift();for(let f=0;f<c;++f)Tb(a+2*(d*c+f),e[f],"i16")}},1543029:a=>fa.length*a,1543115:()=>null!=ha&&null!=ka?1:0,1543228:()=>"undefined"!==typeof AudioContext||"undefined"!==typeof webkitAudioContext?!0:!1,1543375:()=>"undefined"!==typeof navigator.mediaDevices&&
"undefined"!==typeof navigator.mediaDevices.getUserMedia||"undefined"!==typeof navigator.webkitGetUserMedia?!0:!1,1543609:a=>{"undefined"===typeof k.SDL2&&(k.SDL2={});var b=k.SDL2;a?b.capture={}:b.audio={};b.Ei||("undefined"!==typeof AudioContext?b.Ei=new AudioContext:"undefined"!==typeof webkitAudioContext&&(b.Ei=new webkitAudioContext),b.Ei&&Ub(b.Ei));return void 0===b.Ei?-1:0},1544102:()=>k.SDL2.Ei.sampleRate,1544170:(a,b,c,d)=>{function e(){}function f(h){void 0!==g.capture.vj&&(clearTimeout(g.capture.vj),
g.capture.vj=void 0);g.capture.Gj=g.Ei.createMediaStreamSource(h);g.capture.Hi=g.Ei.createScriptProcessor(b,a,1);g.capture.Hi.onaudioprocess=function(n){void 0!==g&&void 0!==g.capture&&(n.outputBuffer.getChannelData(0).fill(0),g.capture.Rj=n.inputBuffer,Vb("vi",c,[d]))};g.capture.Gj.connect(g.capture.Hi);g.capture.Hi.connect(g.Ei.destination);g.capture.stream=h}var g=k.SDL2;g.capture.Jj=g.Ei.createBuffer(a,b,g.Ei.sampleRate);g.capture.Jj.getChannelData(0).fill(0);g.capture.vj=setTimeout(function(){g.capture.Rj=
g.capture.Jj;Vb("vi",c,[d])},b/g.Ei.sampleRate*1E3);void 0!==navigator.mediaDevices&&void 0!==navigator.mediaDevices.getUserMedia?navigator.mediaDevices.getUserMedia({audio:!0,video:!1}).then(f).catch(e):void 0!==navigator.webkitGetUserMedia&&navigator.webkitGetUserMedia({audio:!0,video:!1},f,e)},1545822:(a,b,c,d)=>{var e=k.SDL2;e.audio.Hi=e.Ei.createScriptProcessor(b,0,a);e.audio.Hi.onaudioprocess=function(f){void 0!==e&&void 0!==e.audio&&(e.audio.yk=f.outputBuffer,Vb("vi",c,[d]))};e.audio.Hi.connect(e.Ei.destination)},
1546232:(a,b)=>{for(var c=k.SDL2,d=c.capture.Rj.numberOfChannels,e=0;e<d;++e){var f=c.capture.Rj.getChannelData(e);if(f.length!=b)throw"Web Audio capture buffer length mismatch! Destination size: "+f.length+" samples vs expected "+b+" samples!";if(1==d)for(var g=0;g<b;++g)Tb(a+4*g,f[g],"float");else for(g=0;g<b;++g)Tb(a+4*(g*d+e),f[g],"float")}},1546837:(a,b)=>{for(var c=k.SDL2,d=c.audio.yk.numberOfChannels,e=0;e<d;++e){var f=c.audio.yk.getChannelData(e);if(f.length!=b)throw"Web Audio output buffer length mismatch! Destination size: "+
f.length+" samples vs expected "+b+" samples!";for(var g=0;g<b;++g)f[g]=H[a+(g*d+e<<2)>>2]}},1547317:a=>{var b=k.SDL2;if(a){void 0!==b.capture.vj&&clearTimeout(b.capture.vj);if(void 0!==b.capture.stream){a=b.capture.stream.getAudioTracks();for(var c=0;c<a.length;c++)b.capture.stream.removeTrack(a[c]);b.capture.stream=void 0}void 0!==b.capture.Hi&&(b.capture.Hi.onaudioprocess=function(){},b.capture.Hi.disconnect(),b.capture.Hi=void 0);void 0!==b.capture.Gj&&(b.capture.Gj.disconnect(),b.capture.Gj=
void 0);void 0!==b.capture.Jj&&(b.capture.Jj=void 0);b.capture=void 0}else void 0!=b.audio.Hi&&(b.audio.Hi.disconnect(),b.audio.Hi=void 0),b.audio=void 0;void 0!==b.Ei&&void 0===b.audio&&void 0===b.capture&&(b.Ei.close(),b.Ei=void 0)},1548489:(a,b,c)=>{k.SDL2||(k.SDL2={});var d=k.SDL2;d.Uk!==k.canvas&&(d.Pi=k.createContext(k.canvas,!1,!0),d.Uk=k.canvas);if(d.w!==a||d.h!==b||d.hl!==d.Pi)d.image=d.Pi.createImageData(a,b),d.w=a,d.h=b,d.hl=d.Pi;a=d.image.data;b=c>>2;var e=0;if("undefined"!==typeof CanvasPixelArray&&
a instanceof CanvasPixelArray)for(c=a.length;e<c;){var f=E[b];a[e]=f&255;a[e+1]=f>>8&255;a[e+2]=f>>16&255;a[e+3]=255;b++;e+=4}else if(d.Xk!==a&&(d.Wk=new Int32Array(a.buffer),d.Yk=new Uint8Array(a.buffer),d.Xk=a),a=d.Wk,c=a.length,a.set(E.subarray(b,b+c)),a=d.Yk,b=3,e=b+4*c,0==c%8)for(;b<e;)a[b]=255,b=b+4|0,a[b]=255,b=b+4|0,a[b]=255,b=b+4|0,a[b]=255,b=b+4|0,a[b]=255,b=b+4|0,a[b]=255,b=b+4|0,a[b]=255,b=b+4|0,a[b]=255,b=b+4|0;else for(;b<e;)a[b]=255,b=b+4|0;d.Pi.putImageData(d.image,0,0)},1549958:(a,
b,c,d,e)=>{var f=document.createElement("canvas");f.width=a;f.height=b;var g=f.getContext("2d");a=g.createImageData(a,b);b=a.data;e>>=2;var h=0,n;if("undefined"!==typeof CanvasPixelArray&&b instanceof CanvasPixelArray)for(n=b.length;h<n;){var p=E[e];b[h]=p&255;b[h+1]=p>>8&255;b[h+2]=p>>16&255;b[h+3]=p>>24&255;e++;h+=4}else b=new Int32Array(b.buffer),n=b.length,b.set(E.subarray(e,e+n));g.putImageData(a,0,0);c=0===c&&0===d?"url("+f.toDataURL()+"), auto":"url("+f.toDataURL()+") "+c+" "+d+", auto";d=
m(c.length+1);t(c,w,d,c.length+1);return d},1550947:a=>{k.canvas&&(k.canvas.style.cursor=a?x(w,a):"")},1551030:()=>{k.canvas&&(k.canvas.style.cursor="none")},1551099:()=>window.innerWidth,1551129:()=>window.innerHeight};function jb(a){this.name="ExitStatus";this.message=`Program terminated with exit(${a})`;this.status=a}
var Xb=(a,b,c)=>{a.addEventListener(b,c,{once:!0})},Ub=a=>{var b;b||(b=[document,document.getElementById("canvas")]);["keydown","mousedown","touchstart"].forEach(c=>{b.forEach(d=>{d&&Xb(d,c,()=>{"suspended"===a.state&&a.resume()})})})},Yb=a=>{for(;0<a.length;)a.shift()(k)},Zb=[],$b,M=a=>{var b=Zb[a];b||(a>=Zb.length&&(Zb.length=a+1),Zb[a]=b=$b.get(a));return b},Vb=(a,b,c)=>{a.includes("j")?(a=k["dynCall_"+a],b=c&&c.length?a.apply(null,[b].concat(c)):a.call(null,b)):b=M(b).apply(null,c);return b};
function Sb(a,b="i8"){b.endsWith("*")&&(b="*");switch(b){case "i1":return D[a>>0];case "i8":return D[a>>0];case "i16":return qb[a>>1];case "i32":return E[a>>2];case "i64":mb("to do getValue(i64) use WASM_BIGINT");case "float":return H[a>>2];case "double":return sb[a>>3];case "*":return G[a>>2];default:mb(`invalid type for getValue: ${b}`)}}var bc=k.noExitRuntime||!0;
function Tb(a,b,c="i8"){c.endsWith("*")&&(c="*");switch(c){case "i1":D[a>>0]=b;break;case "i8":D[a>>0]=b;break;case "i16":qb[a>>1]=b;break;case "i32":E[a>>2]=b;break;case "i64":mb("to do setValue(i64) use WASM_BIGINT");case "float":H[a>>2]=b;break;case "double":sb[a>>3]=b;break;case "*":G[a>>2]=b;break;default:mb(`invalid type for setValue: ${c}`)}}
var cc=(a,b)=>{for(var c=0,d=a.length-1;0<=d;d--){var e=a[d];"."===e?a.splice(d,1):".."===e?(a.splice(d,1),c++):c&&(a.splice(d,1),c--)}if(b)for(;c;c--)a.unshift("..");return a},Ma=a=>{var b="/"===a.charAt(0),c="/"===a.substr(-1);(a=cc(a.split("/").filter(d=>!!d),!b).join("/"))||b||(a=".");a&&c&&(a+="/");return(b?"/":"")+a},dc=a=>{var b=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(a).slice(1);a=b[0];b=b[1];if(!a&&!b)return".";b&&(b=b.substr(0,b.length-1));return a+b},ec=a=>
{if("/"===a)return"/";a=Ma(a);a=a.replace(/\/$/,"");var b=a.lastIndexOf("/");return-1===b?a:a.substr(b+1)},fc=()=>{if("object"==typeof crypto&&"function"==typeof crypto.getRandomValues)return c=>crypto.getRandomValues(c);if(cb)try{var a=require("crypto");if(a.randomFillSync)return c=>a.randomFillSync(c);var b=a.randomBytes;return c=>(c.set(b(c.byteLength)),c)}catch(c){}mb("initRandomDevice")},gc=a=>(gc=fc())(a);
function hc(){for(var a="",b=!1,c=arguments.length-1;-1<=c&&!b;c--){b=0<=c?arguments[c]:ic;if("string"!=typeof b)throw new TypeError("Arguments to path.resolve must be strings");if(!b)return"";a=b+"/"+a;b="/"===b.charAt(0)}a=cc(a.split("/").filter(d=>!!d),!b).join("/");return(b?"/":"")+a||"."}
var jc=(a,b)=>{function c(g){for(var h=0;h<g.length&&""===g[h];h++);for(var n=g.length-1;0<=n&&""===g[n];n--);return h>n?[]:g.slice(h,n-h+1)}a=hc(a).substr(1);b=hc(b).substr(1);a=c(a.split("/"));b=c(b.split("/"));for(var d=Math.min(a.length,b.length),e=d,f=0;f<d;f++)if(a[f]!==b[f]){e=f;break}d=[];for(f=e;f<a.length;f++)d.push("..");d=d.concat(b.slice(e));return d.join("/")},kc="undefined"!=typeof TextDecoder?new TextDecoder("utf8"):void 0,x=(a,b,c)=>{var d=b+c;for(c=b;a[c]&&!(c>=d);)++c;if(16<c-b&&
a.buffer&&kc)return kc.decode(a.subarray(b,c));for(d="";b<c;){var e=a[b++];if(e&128){var f=a[b++]&63;if(192==(e&224))d+=String.fromCharCode((e&31)<<6|f);else{var g=a[b++]&63;e=224==(e&240)?(e&15)<<12|f<<6|g:(e&7)<<18|f<<12|g<<6|a[b++]&63;65536>e?d+=String.fromCharCode(e):(e-=65536,d+=String.fromCharCode(55296|e>>10,56320|e&1023))}}else d+=String.fromCharCode(e)}return d},lc=[],aa=a=>{for(var b=0,c=0;c<a.length;++c){var d=a.charCodeAt(c);127>=d?b++:2047>=d?b+=2:55296<=d&&57343>=d?(b+=4,++c):b+=3}return b},
t=(a,b,c,d)=>{if(!(0<d))return 0;var e=c;d=c+d-1;for(var f=0;f<a.length;++f){var g=a.charCodeAt(f);if(55296<=g&&57343>=g){var h=a.charCodeAt(++f);g=65536+((g&1023)<<10)|h&1023}if(127>=g){if(c>=d)break;b[c++]=g}else{if(2047>=g){if(c+1>=d)break;b[c++]=192|g>>6}else{if(65535>=g){if(c+2>=d)break;b[c++]=224|g>>12}else{if(c+3>=d)break;b[c++]=240|g>>18;b[c++]=128|g>>12&63}b[c++]=128|g>>6&63}b[c++]=128|g&63}}b[c]=0;return c-e};
function mc(a,b){var c=Array(aa(a)+1);a=t(a,c,0,c.length);b&&(c.length=a);return c}var nc=[];function oc(a,b){nc[a]={input:[],output:[],Wi:b};pc(a,qc)}
var qc={open(a){var b=nc[a.node.rdev];if(!b)throw new N(43);a.tty=b;a.seekable=!1},close(a){a.tty.Wi.fsync(a.tty)},fsync(a){a.tty.Wi.fsync(a.tty)},read(a,b,c,d){if(!a.tty||!a.tty.Wi.Bk)throw new N(60);for(var e=0,f=0;f<d;f++){try{var g=a.tty.Wi.Bk(a.tty)}catch(h){throw new N(29);}if(void 0===g&&0===e)throw new N(6);if(null===g||void 0===g)break;e++;b[c+f]=g}e&&(a.node.timestamp=Date.now());return e},write(a,b,c,d){if(!a.tty||!a.tty.Wi.ck)throw new N(60);try{for(var e=0;e<d;e++)a.tty.Wi.ck(a.tty,b[c+
e])}catch(f){throw new N(29);}d&&(a.node.timestamp=Date.now());return e}},rc={Bk(){a:{if(!lc.length){var a=null;if(cb){var b=Buffer.alloc(256),c=0,d=process.stdin.fd;try{c=fs.readSync(d,b)}catch(e){if(e.toString().includes("EOF"))c=0;else throw e;}0<c?a=b.slice(0,c).toString("utf-8"):a=null}else"undefined"!=typeof window&&"function"==typeof window.prompt?(a=window.prompt("Input: "),null!==a&&(a+="\n")):"function"==typeof readline&&(a=readline(),null!==a&&(a+="\n"));if(!a){a=null;break a}lc=mc(a,!0)}a=
lc.shift()}return a},ck(a,b){null===b||10===b?(kb(x(a.output,0)),a.output=[]):0!=b&&a.output.push(b)},fsync(a){a.output&&0<a.output.length&&(kb(x(a.output,0)),a.output=[])},kl(){return{Nl:25856,Pl:5,Ml:191,Ol:35387,Ll:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ll(){return 0},ml(){return[24,80]}},sc={ck(a,b){null===b||10===b?(l(x(a.output,0)),a.output=[]):0!=b&&a.output.push(b)},fsync(a){a.output&&0<a.output.length&&(l(x(a.output,0)),a.output=[])}};
function Qa(a){return a.zi?a.zi.subarray?a.zi.subarray(0,a.Bi):new Uint8Array(a.zi):new Uint8Array(0)}function tc(a,b){var c=a.zi?a.zi.length:0;c>=b||(b=Math.max(b,c*(1048576>c?2:1.125)>>>0),0!=c&&(b=Math.max(b,256)),c=a.zi,a.zi=new Uint8Array(b),0<a.Bi&&a.zi.set(c.subarray(0,a.Bi),0))}
var A={Si:null,Fi(){return A.createNode(null,"/",16895,0)},createNode(a,b,c,d){if(24576===(c&61440)||4096===(c&61440))throw new N(63);A.Si||(A.Si={dir:{node:{Ri:A.yi.Ri,Ii:A.yi.Ii,lookup:A.yi.lookup,Hj:A.yi.Hj,rename:A.yi.rename,unlink:A.yi.unlink,rmdir:A.yi.rmdir,readdir:A.yi.readdir,symlink:A.yi.symlink},stream:{hj:A.Ai.hj}},file:{node:{Ri:A.yi.Ri,Ii:A.yi.Ii},stream:{hj:A.Ai.hj,read:A.Ai.read,write:A.Ai.write,Aj:A.Ai.Aj,$j:A.Ai.$j,Hk:A.Ai.Hk}},link:{node:{Ri:A.yi.Ri,Ii:A.yi.Ii,readlink:A.yi.readlink},
stream:{}},xk:{node:{Ri:A.yi.Ri,Ii:A.yi.Ii},stream:uc}});c=vc(a,b,c,d);C(c.mode)?(c.yi=A.Si.dir.node,c.Ai=A.Si.dir.stream,c.zi={}):32768===(c.mode&61440)?(c.yi=A.Si.file.node,c.Ai=A.Si.file.stream,c.Bi=0,c.zi=null):40960===(c.mode&61440)?(c.yi=A.Si.link.node,c.Ai=A.Si.link.stream):8192===(c.mode&61440)&&(c.yi=A.Si.xk.node,c.Ai=A.Si.xk.stream);c.timestamp=Date.now();a&&(a.zi[b]=c,a.timestamp=c.timestamp);return c},yi:{Ri(a){var b={};b.dev=8192===(a.mode&61440)?a.id:1;b.ino=a.id;b.mode=a.mode;b.nlink=
1;b.uid=0;b.gid=0;b.rdev=a.rdev;C(a.mode)?b.size=4096:32768===(a.mode&61440)?b.size=a.Bi:40960===(a.mode&61440)?b.size=a.link.length:b.size=0;b.atime=new Date(a.timestamp);b.mtime=new Date(a.timestamp);b.ctime=new Date(a.timestamp);b.Tk=4096;b.blocks=Math.ceil(b.size/b.Tk);return b},Ii(a,b){void 0!==b.mode&&(a.mode=b.mode);void 0!==b.timestamp&&(a.timestamp=b.timestamp);if(void 0!==b.size&&(b=b.size,a.Bi!=b))if(0==b)a.zi=null,a.Bi=0;else{var c=a.zi;a.zi=new Uint8Array(b);c&&a.zi.set(c.subarray(0,
Math.min(b,a.Bi)));a.Bi=b}},lookup(){throw wc[44];},Hj(a,b,c,d){return A.createNode(a,b,c,d)},rename(a,b,c){if(C(a.mode)){try{var d=xc(b,c)}catch(f){}if(d)for(var e in d.zi)throw new N(55);}delete a.parent.zi[a.name];a.parent.timestamp=Date.now();a.name=c;b.zi[c]=a;b.timestamp=a.parent.timestamp;a.parent=b},unlink(a,b){delete a.zi[b];a.timestamp=Date.now()},rmdir(a,b){var c=xc(a,b),d;for(d in c.zi)throw new N(55);delete a.zi[b];a.timestamp=Date.now()},readdir(a){var b=[".",".."],c;for(c in a.zi)a.zi.hasOwnProperty(c)&&
b.push(c);return b},symlink(a,b,c){a=A.createNode(a,b,41471,0);a.link=c;return a},readlink(a){if(40960!==(a.mode&61440))throw new N(28);return a.link}},Ai:{read(a,b,c,d,e){var f=a.node.zi;if(e>=a.node.Bi)return 0;a=Math.min(a.node.Bi-e,d);if(8<a&&f.subarray)b.set(f.subarray(e,e+a),c);else for(d=0;d<a;d++)b[c+d]=f[e+d];return a},write(a,b,c,d,e,f){b.buffer===D.buffer&&(f=!1);if(!d)return 0;a=a.node;a.timestamp=Date.now();if(b.subarray&&(!a.zi||a.zi.subarray)){if(f)return a.zi=b.subarray(c,c+d),a.Bi=
d;if(0===a.Bi&&0===e)return a.zi=b.slice(c,c+d),a.Bi=d;if(e+d<=a.Bi)return a.zi.set(b.subarray(c,c+d),e),d}tc(a,e+d);if(a.zi.subarray&&b.subarray)a.zi.set(b.subarray(c,c+d),e);else for(f=0;f<d;f++)a.zi[e+f]=b[c+f];a.Bi=Math.max(a.Bi,e+d);return d},hj(a,b,c){1===c?b+=a.position:2===c&&32768===(a.node.mode&61440)&&(b+=a.node.Bi);if(0>b)throw new N(28);return b},Aj(a,b,c){tc(a.node,b+c);a.node.Bi=Math.max(a.node.Bi,b+c)},$j(a,b,c,d,e){if(32768!==(a.node.mode&61440))throw new N(43);a=a.node.zi;if(e&2||
a.buffer!==D.buffer){if(0<c||c+b<a.length)a.subarray?a=a.subarray(c,c+b):a=Array.prototype.slice.call(a,c,c+b);c=!0;mb();b=void 0;if(!b)throw new N(48);D.set(a,b)}else c=!1,b=a.byteOffset;return{uj:b,kj:c}},Hk(a,b,c,d){A.Ai.write(a,b,0,d,c,!1);return 0}}},yc=(a,b,c)=>{var d=`al ${a}`;fb(a,e=>{e||mb(`Loading data file "${a}" failed (no arrayBuffer).`);b(new Uint8Array(e));d&&Fb(d)},()=>{if(c)c();else throw`Loading data file "${a}" failed.`;});d&&Eb(d)},zc=k.preloadPlugins||[],Cc=(a,b,c,d)=>{"undefined"!=
typeof Ac&&Bc();var e=!1;zc.forEach(f=>{!e&&f.canHandle(b)&&(f.handle(a,b,c,d),e=!0)});return e},Ec=(a,b,c,d,e,f,g,h,n,p)=>{function r(q){function z(B){p&&p();h||Dc(a,b,B,d,e,n);f&&f();Fb(v)}Cc(q,u,z,()=>{g&&g();Fb(v)})||z(q)}var u=b?hc(Ma(a+"/"+b)):a,v=`cp ${u}`;Eb(v);"string"==typeof c?yc(c,q=>r(q),g):r(c)},Fc=(a,b)=>{var c=0;a&&(c|=365);b&&(c|=146);return c},L={Zi:{},indexedDB:()=>{if("undefined"!=typeof indexedDB)return indexedDB;var a=null;"object"==typeof window&&(a=window.indexedDB||window.mozIndexedDB||
window.webkitIndexedDB||window.msIndexedDB);a||mb("IDBFS used, but indexedDB not supported");return a},Ok:21,ej:"FILE_DATA",Fi:function(a){return A.Fi.apply(null,arguments)},kk:(a,b,c)=>{L.Vj(a,(d,e)=>{if(d)return c(d);L.Wj(a,(f,g)=>{if(f)return c(f);L.dk(b?g:e,b?e:g,c)})})},tl:()=>{Object.values(L.Zi).forEach(a=>a.close());L.Zi={}},el:(a,b)=>{var c=L.Zi[a];if(c)return b(null,c);try{var d=L.indexedDB().open(a,L.Ok)}catch(e){return b(e)}if(!d)return b("Unable to connect to IndexedDB");d.onupgradeneeded=
e=>{var f=e.target.result;e=e.target.transaction;var g;f.objectStoreNames.contains(L.ej)?g=e.objectStore(L.ej):g=f.createObjectStore(L.ej);g.indexNames.contains("timestamp")||g.createIndex("timestamp","timestamp",{unique:!1})};d.onsuccess=()=>{c=d.result;L.Zi[a]=c;b(null,c)};d.onerror=e=>{b(e.target.error);e.preventDefault()}},Vj:(a,b)=>{function c(h){return"."!==h&&".."!==h}function d(h){return n=>Ma(h+"/"+n)}var e={};for(a=Na(a.bj).filter(c).map(d(a.bj));a.length;){var f=a.pop();try{var g=Oa(f)}catch(h){return b(h)}C(g.mode)&&
a.push.apply(a,Na(f).filter(c).map(d(f)));e[f]={timestamp:g.mtime}}return b(null,{type:"local",entries:e})},Wj:(a,b)=>{var c={};L.el(a.bj,(d,e)=>{if(d)return b(d);try{var f=e.transaction([L.ej],"readonly");f.onerror=g=>{b(g.target.error);g.preventDefault()};f.objectStore(L.ej).index("timestamp").openKeyCursor().onsuccess=g=>{g=g.target.result;if(!g)return b(null,{type:"remote",db:e,entries:c});c[g.primaryKey]={timestamp:g.key};g.continue()}}catch(g){return b(g)}})},Yj:(a,b)=>{try{var c=Pa(a).node;
var d=Oa(a)}catch(e){return b(e)}return C(d.mode)?b(null,{timestamp:d.mtime,mode:d.mode}):32768===(d.mode&61440)?(c.zi=Qa(c),b(null,{timestamp:d.mtime,mode:d.mode,contents:c.zi})):b(Error("node type not supported"))},ik:(a,b,c)=>{try{if(C(b.mode))Ra(a,b.mode);else if(32768===(b.mode&61440))Sa(a,b.contents);else return c(Error("node type not supported"));Ta(a,b.mode);Ua(a,b.timestamp,b.timestamp)}catch(d){return c(d)}c(null)},fk:(a,b)=>{try{var c=Oa(a);C(c.mode)?Va(a):32768===(c.mode&61440)&&Wa(a)}catch(d){return b(d)}b(null)},
Zj:(a,b,c)=>{a=a.get(b);a.onsuccess=d=>{c(null,d.target.result)};a.onerror=d=>{c(d.target.error);d.preventDefault()}},jk:(a,b,c,d)=>{try{var e=a.put(c,b)}catch(f){d(f);return}e.onsuccess=()=>{d(null)};e.onerror=f=>{d(f.target.error);f.preventDefault()}},gk:(a,b,c)=>{a=a.delete(b);a.onsuccess=()=>{c(null)};a.onerror=d=>{c(d.target.error);d.preventDefault()}},dk:(a,b,c)=>{function d(r){if(r&&!h)return h=!0,c(r)}var e=0,f=[];Object.keys(a.entries).forEach(function(r){var u=a.entries[r],v=b.entries[r];
v&&u.timestamp.getTime()==v.timestamp.getTime()||(f.push(r),e++)});var g=[];Object.keys(b.entries).forEach(function(r){a.entries[r]||(g.push(r),e++)});if(!e)return c(null);var h=!1,n=("remote"===a.type?a.db:b.db).transaction([L.ej],"readwrite"),p=n.objectStore(L.ej);n.onerror=r=>{d(this.error);r.preventDefault()};n.oncomplete=()=>{h||c(null)};f.sort().forEach(r=>{"local"===b.type?L.Zj(p,r,(u,v)=>{if(u)return d(u);L.ik(r,v,d)}):L.Yj(r,(u,v)=>{if(u)return d(u);L.jk(p,r,v,d)})});g.sort().reverse().forEach(r=>
{"local"===b.type?L.fk(r,d):L.gk(p,r,d)})}},Gc=null,Hc={},Ic=[],Jc=1,Kc=null,ic="/",Lc=!0,N=null,wc={},Mc=0;
function Pa(a,b={}){a=hc(a);if(!a)return{path:"",node:null};b=Object.assign({zk:!0,ek:0},b);if(8<b.ek)throw new N(32);a=a.split("/").filter(g=>!!g);for(var c=Gc,d="/",e=0;e<a.length;e++){var f=e===a.length-1;if(f&&b.parent)break;c=xc(c,a[e]);d=Ma(d+"/"+a[e]);c.aj&&(!f||f&&b.zk)&&(c=c.aj.root);if(!f||b.fj)for(f=0;40960===(c.mode&61440);)if(c=Nc(d),d=hc(dc(d),c),c=Pa(d,{ek:b.ek+1}).node,40<f++)throw new N(32);}return{path:d,node:c}}
function Oc(a){for(var b;;){if(a===a.parent)return a=a.Fi.bj,b?"/"!==a[a.length-1]?`${a}/${b}`:a+b:a;b=b?`${a.name}/${b}`:a.name;a=a.parent}}function Pc(a,b){for(var c=0,d=0;d<b.length;d++)c=(c<<5)-c+b.charCodeAt(d)|0;return(a+c>>>0)%Kc.length}function Qc(a){var b=Pc(a.parent.id,a.name);a.nj=Kc[b];Kc[b]=a}function Rc(a){var b=Pc(a.parent.id,a.name);if(Kc[b]===a)Kc[b]=a.nj;else for(b=Kc[b];b;){if(b.nj===a){b.nj=a.nj;break}b=b.nj}}
function xc(a,b){var c;if(c=(c=Sc(a,"x"))?c:a.yi.lookup?0:2)throw new N(c,a);for(c=Kc[Pc(a.id,b)];c;c=c.nj){var d=c.name;if(c.parent.id===a.id&&d===b)return c}return a.yi.lookup(a,b)}function vc(a,b,c,d){a=new Tc(a,b,c,d);Qc(a);return a}function C(a){return 16384===(a&61440)}function Uc(a){var b=["r","w","rw"][a&3];a&512&&(b+="w");return b}
function Sc(a,b){if(Lc)return 0;if(!b.includes("r")||a.mode&292){if(b.includes("w")&&!(a.mode&146)||b.includes("x")&&!(a.mode&73))return 2}else return 2;return 0}function Vc(a,b){try{return xc(a,b),20}catch(c){}return Sc(a,"wx")}function Wc(a,b,c){try{var d=xc(a,b)}catch(e){return e.Ci}if(a=Sc(a,"wx"))return a;if(c){if(!C(d.mode))return 54;if(d===d.parent||Oc(d)===ic)return 10}else if(C(d.mode))return 31;return 0}function Xc(){for(var a=0;4096>=a;a++)if(!Ic[a])return a;throw new N(33);}
function Yc(a){a=Ic[a];if(!a)throw new N(8);return a}function Zc(a,b=-1){$c||($c=function(){this.xi={}},$c.prototype={},Object.defineProperties($c.prototype,{object:{get(){return this.node},set(c){this.node=c}},flags:{get(){return this.xi.flags},set(c){this.xi.flags=c}},position:{get(){return this.xi.position},set(c){this.xi.position=c}}}));a=Object.assign(new $c,a);-1==b&&(b=Xc());a.fd=b;return Ic[b]=a}var uc={open(a){a.Ai=Hc[a.node.rdev].Ai;a.Ai.open&&a.Ai.open(a)},hj(){throw new N(70);}};
function pc(a,b){Hc[a]={Ai:b}}function ad(){for(var a=[],b=[Gc.Fi];b.length;){var c=b.pop();a.push(c);b.push.apply(b,c.Gk)}return a}function Ob(a,b){function c(g){Mc--;return b(g)}function d(g){if(g){if(!d.$k)return d.$k=!0,c(g)}else++f>=e.length&&c(null)}"function"==typeof a&&(b=a,a=!1);Mc++;1<Mc&&l(`warning: ${Mc} FS.syncfs operations in flight at once, probably just doing extra work`);var e=ad(),f=0;e.forEach(g=>{if(!g.type.kk)return d(null);g.type.kk(g,a,d)})}
function Rb(a,b){var c="/"===b,d=!b;if(c&&Gc)throw new N(10);if(!c&&!d){var e=Pa(b,{zk:!1});b=e.path;e=e.node;if(e.aj)throw new N(10);if(!C(e.mode))throw new N(54);}b={type:a,$l:{},bj:b,Gk:[]};a=a.Fi(b);a.Fi=b;b.root=a;c?Gc=a:e&&(e.aj=b,e.Fi&&e.Fi.Gk.push(b))}function bd(a,b,c){var d=Pa(a,{parent:!0}).node;a=ec(a);if(!a||"."===a||".."===a)throw new N(28);var e=Vc(d,a);if(e)throw new N(e);if(!d.yi.Hj)throw new N(63);return d.yi.Hj(d,a,b,c)}
function Qb(a,b){return bd(a,(void 0!==b?b:511)&1023|16384,0)}function Ra(a,b){a=a.split("/");for(var c="",d=0;d<a.length;++d)if(a[d]){c+="/"+a[d];try{Qb(c,b)}catch(e){if(20!=e.Ci)throw e;}}}function cd(a,b,c){"undefined"==typeof c&&(c=b,b=438);return bd(a,b|8192,c)}function dd(a,b){if(!hc(a))throw new N(44);var c=Pa(b,{parent:!0}).node;if(!c)throw new N(44);b=ec(b);var d=Vc(c,b);if(d)throw new N(d);if(!c.yi.symlink)throw new N(63);c.yi.symlink(c,b,a)}
function Va(a){var b=Pa(a,{parent:!0}).node;a=ec(a);var c=xc(b,a),d=Wc(b,a,!0);if(d)throw new N(d);if(!b.yi.rmdir)throw new N(63);if(c.aj)throw new N(10);b.yi.rmdir(b,a);Rc(c)}function Na(a){a=Pa(a,{fj:!0}).node;if(!a.yi.readdir)throw new N(54);return a.yi.readdir(a)}function Wa(a){var b=Pa(a,{parent:!0}).node;if(!b)throw new N(44);a=ec(a);var c=xc(b,a),d=Wc(b,a,!1);if(d)throw new N(d);if(!b.yi.unlink)throw new N(63);if(c.aj)throw new N(10);b.yi.unlink(b,a);Rc(c)}
function Nc(a){a=Pa(a).node;if(!a)throw new N(44);if(!a.yi.readlink)throw new N(28);return hc(Oc(a.parent),a.yi.readlink(a))}function Oa(a,b){a=Pa(a,{fj:!b}).node;if(!a)throw new N(44);if(!a.yi.Ri)throw new N(63);return a.yi.Ri(a)}function ed(a){return Oa(a,!0)}function Ta(a,b){a="string"==typeof a?Pa(a,{fj:!0}).node:a;if(!a.yi.Ii)throw new N(63);a.yi.Ii(a,{mode:b&4095|a.mode&-4096,timestamp:Date.now()})}function Ua(a,b,c){a=Pa(a,{fj:!0}).node;a.yi.Ii(a,{timestamp:Math.max(b,c)})}
function fd(a,b,c){if(""===a)throw new N(44);if("string"==typeof b){var d={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[b];if("undefined"==typeof d)throw Error(`Unknown file open mode: ${b}`);b=d}c=b&64?("undefined"==typeof c?438:c)&4095|32768:0;if("object"==typeof a)var e=a;else{a=Ma(a);try{e=Pa(a,{fj:!(b&131072)}).node}catch(f){}}d=!1;if(b&64)if(e){if(b&128)throw new N(20);}else e=bd(a,c,0),d=!0;if(!e)throw new N(44);8192===(e.mode&61440)&&(b&=-513);if(b&65536&&!C(e.mode))throw new N(54);if(!d&&
(c=e?40960===(e.mode&61440)?32:C(e.mode)&&("r"!==Uc(b)||b&512)?31:Sc(e,Uc(b)):44))throw new N(c);if(b&512&&!d){c=e;c="string"==typeof c?Pa(c,{fj:!0}).node:c;if(!c.yi.Ii)throw new N(63);if(C(c.mode))throw new N(31);if(32768!==(c.mode&61440))throw new N(28);if(d=Sc(c,"w"))throw new N(d);c.yi.Ii(c,{size:0,timestamp:Date.now()})}b&=-131713;e=Zc({node:e,path:Oc(e),flags:b,seekable:!0,position:0,Ai:e.Ai,Al:[],error:!1});e.Ai.open&&e.Ai.open(e);!k.logReadFiles||b&1||(gd||(gd={}),a in gd||(gd[a]=1));return e}
function hd(a){if(null===a.fd)throw new N(8);a.gj&&(a.gj=null);try{a.Ai.close&&a.Ai.close(a)}catch(b){throw b;}finally{Ic[a.fd]=null}a.fd=null}function jd(a,b,c){if(null===a.fd)throw new N(8);if(!a.seekable||!a.Ai.hj)throw new N(70);if(0!=c&&1!=c&&2!=c)throw new N(28);a.position=a.Ai.hj(a,b,c);a.Al=[];return a.position}
function kd(a,b,c,d,e,f){if(0>d||0>e)throw new N(28);if(null===a.fd)throw new N(8);if(0===(a.flags&2097155))throw new N(8);if(C(a.node.mode))throw new N(31);if(!a.Ai.write)throw new N(28);a.seekable&&a.flags&1024&&jd(a,0,2);var g="undefined"!=typeof e;if(!g)e=a.position;else if(!a.seekable)throw new N(70);b=a.Ai.write(a,b,c,d,e,f);g||(a.position+=b);return b}
function Sa(a,b){var c={vk:!0};c.flags=c.flags||577;a=fd(a,c.flags,c.mode);if("string"==typeof b){var d=new Uint8Array(aa(b)+1);b=t(b,d,0,d.length);kd(a,d,0,b,void 0,c.vk)}else if(ArrayBuffer.isView(b))kd(a,b,0,b.byteLength,void 0,c.vk);else throw Error("Unsupported data type");hd(a)}
function ld(){N||(N=function(a,b){this.name="ErrnoError";this.node=b;this.ul=function(c){this.Ci=c};this.ul(a);this.message="FS error"},N.prototype=Error(),N.prototype.constructor=N,[44].forEach(a=>{wc[a]=new N(a);wc[a].stack="<generic error, no stack>"}))}var md;function nd(a,b){a="string"==typeof a?a:Oc(a);for(b=b.split("/").reverse();b.length;){var c=b.pop();if(c){var d=Ma(a+"/"+c);try{Qb(d)}catch(e){}a=d}}return d}
function od(a,b,c,d){a=Ma(("string"==typeof a?a:Oc(a))+"/"+b);c=Fc(c,d);return bd(a,(void 0!==c?c:438)&4095|32768,0)}function Dc(a,b,c,d,e,f){var g=b;a&&(a="string"==typeof a?a:Oc(a),g=b?Ma(a+"/"+b):a);a=Fc(d,e);g=bd(g,(void 0!==a?a:438)&4095|32768,0);if(c){if("string"==typeof c){b=Array(c.length);d=0;for(e=c.length;d<e;++d)b[d]=c.charCodeAt(d);c=b}Ta(g,a|146);b=fd(g,577);kd(b,c,0,c.length,0,f);hd(b);Ta(g,a)}return g}
function pd(a,b,c,d){a=Ma(("string"==typeof a?a:Oc(a))+"/"+b);b=Fc(!!c,!!d);pd.Ek||(pd.Ek=64);var e=pd.Ek++<<8|0;pc(e,{open(f){f.seekable=!1},close(){d&&d.buffer&&d.buffer.length&&d(10)},read(f,g,h,n){for(var p=0,r=0;r<n;r++){try{var u=c()}catch(v){throw new N(29);}if(void 0===u&&0===p)throw new N(6);if(null===u||void 0===u)break;p++;g[h+r]=u}p&&(f.node.timestamp=Date.now());return p},write(f,g,h,n){for(var p=0;p<n;p++)try{d(g[h+p])}catch(r){throw new N(29);}n&&(f.node.timestamp=Date.now());return p}});
return cd(a,b,e)}function qd(a){if(!(a.nl||a.ol||a.link||a.zi)){if("undefined"!=typeof XMLHttpRequest)throw Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");if(eb)try{a.zi=mc(eb(a.url),!0),a.Bi=a.zi.length}catch(b){throw new N(29);}else throw Error("Cannot load without read() or XMLHttpRequest.");}}
function rd(a,b,c,d,e){function f(){this.Xj=!1;this.Xi=[]}f.prototype.get=function(r){if(!(r>this.length-1||0>r)){var u=r%this.chunkSize;return this.Ck(r/this.chunkSize|0)[u]}};f.prototype.xi=function(r){this.Ck=r};f.prototype.uk=function(){var r=new XMLHttpRequest;r.open("HEAD",c,!1);r.send(null);if(!(200<=r.status&&300>r.status||304===r.status))throw Error("Couldn't load "+c+". Status: "+r.status);var u=Number(r.getResponseHeader("Content-length")),v,q=(v=r.getResponseHeader("Accept-Ranges"))&&
"bytes"===v;r=(v=r.getResponseHeader("Content-Encoding"))&&"gzip"===v;var z=1048576;q||(z=u);var B=this;B.xi(J=>{var R=J*z,da=(J+1)*z-1;da=Math.min(da,u-1);if("undefined"==typeof B.Xi[J]){var F=B.Xi;if(R>da)throw Error("invalid range ("+R+", "+da+") or no bytes requested!");if(da>u-1)throw Error("only "+u+" bytes available! programmer error!");var U=new XMLHttpRequest;U.open("GET",c,!1);u!==z&&U.setRequestHeader("Range","bytes="+R+"-"+da);U.responseType="arraybuffer";U.overrideMimeType&&U.overrideMimeType("text/plain; charset=x-user-defined");
U.send(null);if(!(200<=U.status&&300>U.status||304===U.status))throw Error("Couldn't load "+c+". Status: "+U.status);R=void 0!==U.response?new Uint8Array(U.response||[]):mc(U.responseText||"",!0);F[J]=R}if("undefined"==typeof B.Xi[J])throw Error("doXHR failed!");return B.Xi[J]});if(r||!u)z=u=1,z=u=this.Ck(0).length,kb("LazyFiles on gzip forces download of the whole file when length is accessed");this.Sk=u;this.Rk=z;this.Xj=!0};if("undefined"!=typeof XMLHttpRequest){if(!bb)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";
var g=new f;Object.defineProperties(g,{length:{get:function(){this.Xj||this.uk();return this.Sk}},chunkSize:{get:function(){this.Xj||this.uk();return this.Rk}}});var h=void 0}else h=c,g=void 0;var n=od(a,b,d,e);g?n.zi=g:h&&(n.zi=null,n.url=h);Object.defineProperties(n,{Bi:{get:function(){return this.zi.length}}});var p={};Object.keys(n.Ai).forEach(r=>{var u=n.Ai[r];p[r]=function(){qd(n);return u.apply(null,arguments)}});p.read=(r,u,v,q,z)=>{qd(n);r=r.node.zi;if(z>=r.length)u=0;else{q=Math.min(r.length-
z,q);if(r.slice)for(var B=0;B<q;B++)u[v+B]=r[z+B];else for(B=0;B<q;B++)u[v+B]=r.get(z+B);u=q}return u};p.$j=()=>{qd(n);mb();throw new N(48);};n.Ai=p;return n}var sd={},$c,gd,td=(a,b)=>a?x(w,a,b):"";function ud(a,b,c){if("/"===b.charAt(0))return b;a=-100===a?ic:Yc(a).path;if(0==b.length){if(!c)throw new N(44);return a}return Ma(a+"/"+b)}
function vd(a,b,c){try{var d=a(b)}catch(f){if(f&&f.node&&Ma(b)!==Ma(Oc(f.node)))return-54;throw f;}E[c>>2]=d.dev;E[c+4>>2]=d.mode;G[c+8>>2]=d.nlink;E[c+12>>2]=d.uid;E[c+16>>2]=d.gid;E[c+20>>2]=d.rdev;K=[d.size>>>0,(I=d.size,1<=+Math.abs(I)?0<I?+Math.floor(I/4294967296)>>>0:~~+Math.ceil((I-+(~~I>>>0))/4294967296)>>>0:0)];E[c+24>>2]=K[0];E[c+28>>2]=K[1];E[c+32>>2]=4096;E[c+36>>2]=d.blocks;a=d.atime.getTime();b=d.mtime.getTime();var e=d.ctime.getTime();K=[Math.floor(a/1E3)>>>0,(I=Math.floor(a/1E3),1<=
+Math.abs(I)?0<I?+Math.floor(I/4294967296)>>>0:~~+Math.ceil((I-+(~~I>>>0))/4294967296)>>>0:0)];E[c+40>>2]=K[0];E[c+44>>2]=K[1];G[c+48>>2]=a%1E3*1E3;K=[Math.floor(b/1E3)>>>0,(I=Math.floor(b/1E3),1<=+Math.abs(I)?0<I?+Math.floor(I/4294967296)>>>0:~~+Math.ceil((I-+(~~I>>>0))/4294967296)>>>0:0)];E[c+56>>2]=K[0];E[c+60>>2]=K[1];G[c+64>>2]=b%1E3*1E3;K=[Math.floor(e/1E3)>>>0,(I=Math.floor(e/1E3),1<=+Math.abs(I)?0<I?+Math.floor(I/4294967296)>>>0:~~+Math.ceil((I-+(~~I>>>0))/4294967296)>>>0:0)];E[c+72>>2]=K[0];
E[c+76>>2]=K[1];G[c+80>>2]=e%1E3*1E3;K=[d.ino>>>0,(I=d.ino,1<=+Math.abs(I)?0<I?+Math.floor(I/4294967296)>>>0:~~+Math.ceil((I-+(~~I>>>0))/4294967296)>>>0:0)];E[c+88>>2]=K[0];E[c+92>>2]=K[1];return 0}var wd=void 0;function xd(){var a=E[+wd>>2];wd+=4;return a}
var yd=a=>0===a%4&&(0!==a%100||0===a%400),zd=[0,31,60,91,121,152,182,213,244,274,305,335],Ad=[0,31,59,90,120,151,181,212,243,273,304,334],y=a=>{var b=aa(a)+1,c=m(b);c&&t(a,w,c,b);return c},Kd=(a,b)=>{Bd=a;Cd=b;if(Dd)if(Ed||(Ed=!0),0==a)Fd=function(){var d=Math.max(0,Gd+b-Hd())|0;setTimeout(Id,d)};else if(1==a)Fd=function(){Jd(Id)};else if(2==a){if("undefined"==typeof setImmediate){var c=[];addEventListener("message",d=>{if("setimmediate"===d.data||"setimmediate"===d.data.target)d.stopPropagation(),
c.shift()()},!0);setImmediate=function(d){c.push(d);bb?(void 0===k.setImmediates&&(k.setImmediates=[]),k.setImmediates.push(d),postMessage({target:"setimmediate"})):postMessage("setimmediate","*")}}Fd=function(){setImmediate(Id)}}},Hd;Hd=()=>performance.now();
var Rd=a=>{!Dd||mb("emscripten_set_main_loop: there can only be one main loop function at once: call emscripten_cancel_main_loop to cancel the previous one before setting a new one with different parameters.");Dd=a;var b=Ld;Ed=!1;Id=function(){if(!ob)if(0<Md.length){var c=Md.shift();c.Vl(c.Kl);if(Nd){var d=Nd,e=0==d%1?d-1:Math.floor(d);Nd=c.Rl?e:(8*d+(e+.5))/9}k.setStatus&&(c=k.statusMessage||"Please wait...",d=Nd,e=Od.Tl,d?d<e?k.setStatus(c+" ("+(e-d)+"/"+e+")"):k.setStatus(c):k.setStatus(""));b<
Ld||setTimeout(Id,0)}else if(!(b<Ld))if(Pd=Pd+1|0,1==Bd&&1<Cd&&0!=Pd%Cd)Fd();else{0==Bd&&(Gd=Hd());if(O)for(c=O.pj,O.pj=O.wj,O.wj=c,c=O.cj,O.cj=O.Lj,O.Lj=c,c=0;21>=c;++c)O.cj[c]=0;ob||k.preMainLoop&&!1===k.preMainLoop()||(Qd(a),k.postMainLoop&&k.postMainLoop());b<Ld||("object"==typeof SDL&&SDL.audio&&SDL.audio.sl&&SDL.audio.sl(),Fd())}}},Sd=a=>{a instanceof jb||"unwind"==a||$a(1,a)},Td=a=>{pb=a;if(!bc){if(k.onExit)k.onExit(a);ob=!0}$a(a,new jb(a))},Ud=a=>{pb=a;Td(a)},Qd=a=>{if(!ob)try{if(a(),!bc)try{pb=
a=pb,Td(a)}catch(b){Sd(b)}}catch(b){Sd(b)}},Vd=a=>{setTimeout(()=>{Qd(a)},1E4)},Ed=!1,Fd=null,Ld=0,Dd=null,Bd=0,Cd=0,Pd=0,Md=[],Od={},Gd,Id,Nd,Wd=!1,Xd=!1,Yd=[];
function Bc(){function a(){Xd=document.pointerLockElement===k.canvas||document.mozPointerLockElement===k.canvas||document.webkitPointerLockElement===k.canvas||document.msPointerLockElement===k.canvas}if(!Zd){Zd=!0;zc.push({canHandle:function(c){return!k.Zl&&/\.(jpg|jpeg|png|bmp)$/i.test(c)},handle:function(c,d,e,f){var g=new Blob([c],{type:$d(d)});g.size!==c.length&&(g=new Blob([(new Uint8Array(c)).buffer],{type:$d(d)}));var h=URL.createObjectURL(g),n=new Image;n.onload=()=>{n.complete||mb(`Image ${d} could not be decoded`);
var p=document.createElement("canvas");p.width=n.width;p.height=n.height;p.getContext("2d").drawImage(n,0,0);URL.revokeObjectURL(h);e&&e(c)};n.onerror=()=>{l(`Image ${h} could not be decoded`);f&&f()};n.src=h}});zc.push({canHandle:function(c){return!k.Yl&&c.substr(-4)in{".ogg":1,".wav":1,".mp3":1}},handle:function(c,d,e){function f(){g||(g=!0,e&&e(c))}var g=!1,h=URL.createObjectURL(new Blob([c],{type:$d(d)})),n=new Audio;n.addEventListener("canplaythrough",()=>f(n),!1);n.onerror=function(){if(!g){l(`warning: browser could not fully decode audio ${d}, trying slower base64 approach`);
for(var p="",r=0,u=0,v=0;v<c.length;v++)for(r=r<<8|c[v],u+=8;6<=u;){var q=r>>u-6&63;u-=6;p+="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[q]}2==u?(p+="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[(r&3)<<4],p+="=="):4==u&&(p+="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[(r&15)<<2],p+="=");n.src="data:audio/x-"+d.substr(-3)+";base64,"+p;f(n)}};n.src=h;Vd(()=>{f(n)})}});var b=k.canvas;b&&(b.requestPointerLock=b.requestPointerLock||b.mozRequestPointerLock||
b.webkitRequestPointerLock||b.msRequestPointerLock||(()=>{}),b.exitPointerLock=document.exitPointerLock||document.mozExitPointerLock||document.webkitExitPointerLock||document.msExitPointerLock||(()=>{}),b.exitPointerLock=b.exitPointerLock.bind(document),document.addEventListener("pointerlockchange",a,!1),document.addEventListener("mozpointerlockchange",a,!1),document.addEventListener("webkitpointerlockchange",a,!1),document.addEventListener("mspointerlockchange",a,!1),k.elementPointerLock&&b.addEventListener("click",
c=>{!Xd&&k.canvas.requestPointerLock&&(k.canvas.requestPointerLock(),c.preventDefault())},!1))}}
function ae(a,b,c,d){if(b&&k.Pi&&a==k.canvas)return k.Pi;var e;if(b){var f={antialias:!1,alpha:!1,Cj:"undefined"!=typeof WebGL2RenderingContext?2:1};if(d)for(var g in d)f[g]=d[g];if("undefined"!=typeof be&&(e=ce(a,f)))var h=de[e].Mi}else h=a.getContext("2d");if(!h)return null;c&&(b||"undefined"==typeof P||mb("cannot set in module if GLctx is used, but we are a non-GL context that would replace it"),k.Pi=h,b&&ee(e),k.Bl=b,Yd.forEach(n=>n()),Bc());return h}var fe=!1,ge=void 0,he=void 0;
function ie(a,b){function c(){Wd=!1;var f=d.parentNode;(document.fullscreenElement||document.mozFullScreenElement||document.msFullscreenElement||document.webkitFullscreenElement||document.webkitCurrentFullScreenElement)===f?(d.exitFullscreen=je,ge&&d.requestPointerLock(),Wd=!0,he?("undefined"!=typeof SDL&&(E[SDL.screen>>2]=G[SDL.screen>>2]|8388608),ke(k.canvas),le()):ke(d)):(f.parentNode.insertBefore(d,f),f.parentNode.removeChild(f),he?("undefined"!=typeof SDL&&(E[SDL.screen>>2]=G[SDL.screen>>2]&
-8388609),ke(k.canvas),le()):ke(d));if(k.onFullScreen)k.onFullScreen(Wd);if(k.onFullscreen)k.onFullscreen(Wd)}ge=a;he=b;"undefined"==typeof ge&&(ge=!0);"undefined"==typeof he&&(he=!1);var d=k.canvas;fe||(fe=!0,document.addEventListener("fullscreenchange",c,!1),document.addEventListener("mozfullscreenchange",c,!1),document.addEventListener("webkitfullscreenchange",c,!1),document.addEventListener("MSFullscreenChange",c,!1));var e=document.createElement("div");d.parentNode.insertBefore(e,d);e.appendChild(d);
e.requestFullscreen=e.requestFullscreen||e.mozRequestFullScreen||e.msRequestFullscreen||(e.webkitRequestFullscreen?()=>e.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT):null)||(e.webkitRequestFullScreen?()=>e.webkitRequestFullScreen(Element.ALLOW_KEYBOARD_INPUT):null);e.requestFullscreen()}
function je(){if(!Wd)return!1;(document.exitFullscreen||document.cancelFullScreen||document.mozCancelFullScreen||document.msExitFullscreen||document.webkitCancelFullScreen||(()=>{})).apply(document,[]);return!0}var me=0;function Jd(a){if("function"==typeof requestAnimationFrame)requestAnimationFrame(a);else{var b=Date.now();if(0===me)me=b+1E3/60;else for(;b+2>=me;)me+=1E3/60;setTimeout(a,Math.max(me-b,0))}}
function $d(a){return{jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",bmp:"image/bmp",ogg:"audio/ogg",wav:"audio/wav",mp3:"audio/mpeg"}[a.substr(a.lastIndexOf(".")+1)]}var ne=[];function le(){var a=k.canvas;ne.forEach(b=>b(a.width,a.height))}
function ke(a,b,c){b&&c?(a.El=b,a.gl=c):(b=a.El,c=a.gl);var d=b,e=c;k.forcedAspectRatio&&0<k.forcedAspectRatio&&(d/e<k.forcedAspectRatio?d=Math.round(e*k.forcedAspectRatio):e=Math.round(d/k.forcedAspectRatio));if((document.fullscreenElement||document.mozFullScreenElement||document.msFullscreenElement||document.webkitFullscreenElement||document.webkitCurrentFullScreenElement)===a.parentNode&&"undefined"!=typeof screen){var f=Math.min(screen.width/d,screen.height/e);d=Math.round(d*f);e=Math.round(e*
f)}he?(a.width!=d&&(a.width=d),a.height!=e&&(a.height=e),"undefined"!=typeof a.style&&(a.style.removeProperty("width"),a.style.removeProperty("height"))):(a.width!=b&&(a.width=b),a.height!=c&&(a.height=c),"undefined"!=typeof a.style&&(d!=b||e!=c?(a.style.setProperty("width",d+"px","important"),a.style.setProperty("height",e+"px","important")):(a.style.removeProperty("width"),a.style.removeProperty("height"))))}
var Ac={},Zd,S=12288,oe=!1,pe=0,qe=0,re=0,se={alpha:!1,depth:!1,stencil:!1,antialias:!1},te={},ue,ve=a=>{var b=a.getExtension("ANGLE_instanced_arrays");b&&(a.vertexAttribDivisor=(c,d)=>b.vertexAttribDivisorANGLE(c,d),a.drawArraysInstanced=(c,d,e,f)=>b.drawArraysInstancedANGLE(c,d,e,f),a.drawElementsInstanced=(c,d,e,f,g)=>b.drawElementsInstancedANGLE(c,d,e,f,g))},we=a=>{var b=a.getExtension("OES_vertex_array_object");b&&(a.createVertexArray=()=>b.createVertexArrayOES(),a.deleteVertexArray=c=>b.deleteVertexArrayOES(c),
a.bindVertexArray=c=>b.bindVertexArrayOES(c),a.isVertexArray=c=>b.isVertexArrayOES(c))},xe=a=>{var b=a.getExtension("WEBGL_draw_buffers");b&&(a.drawBuffers=(c,d)=>b.drawBuffersWEBGL(c,d))},ye=a=>{a.Sl=a.getExtension("WEBGL_draw_instanced_base_vertex_base_instance")},ze=a=>{a.Xl=a.getExtension("WEBGL_multi_draw_instanced_base_vertex_base_instance")},Ae=1,Be=[],Ce={},T=[],De=[],Ee=[],Fe=[],Ge=[],He=[],de=[],Ie=[],Je=[],Ke=[],Le=[],Me=[1,1,2,2,4,4,4,2,3,4,8],Ne={},Oe={},Pe=4;
function V(a){Qe||(Qe=a)}var Re=a=>{for(var b=Ae++,c=a.length;c<b;c++)a[c]=null;return b};
function Se(a){Te=!1;for(var b=0;b<O.Fk;++b){var c=O.Yi[b];if(c.sj&&c.enabled){Te=!0;var d=c.Kj;d=0<d?a*d:c.size*Me[c.type-5120]*a;var e=32-Math.clz32(0===d?0:d-1);var f=O.pj[e],g=O.cj[e];O.cj[e]=O.cj[e]+1&63;var h=f[g];h?e=h:(h=P.getParameter(34964),f[g]=P.createBuffer(),P.bindBuffer(34962,f[g]),P.bufferData(34962,1<<e,35048),P.bindBuffer(34962,h),e=f[g]);P.bindBuffer(34962,e);P.bufferSubData(34962,0,w.subarray(c.uj,c.uj+d));c.pk.call(P,b,c.size,c.type,c.ak,c.Kj,0)}}}
var ce=(a,b)=>{a.Pj||(a.Pj=a.getContext,a.getContext=function(d,e){e=a.Pj(d,e);return"webgl"==d==e instanceof WebGLRenderingContext?e:null});var c=1<b.Cj?a.getContext("webgl2",b):a.getContext("webgl",b);return c?Ue(c,b):0},Ue=(a,b)=>{var c=Re(de),d={handle:c,attributes:b,version:b.Cj,Mi:a};a.canvas&&(a.canvas.qj=d);de[c]=d;("undefined"==typeof b.Tj||b.Tj)&&Ve(d);d.Fk=d.Mi.getParameter(34921);d.Yi=[];for(a=0;a<d.Fk;a++)d.Yi[a]={enabled:!1,sj:!1,size:0,type:0,ak:0,Kj:0,uj:0,pk:null};d.cj=[];d.Lj=[];
d.cj.length=d.Lj.length=22;d.pj=[];d.wj=[];d.pj.length=d.wj.length=22;d.oj=[];d.oj.length=22;for(a=0;21>=a;++a){d.oj[a]=null;d.cj[a]=d.Lj[a]=0;d.pj[a]=[];d.wj[a]=[];b=d.pj[a];var e=d.wj[a];b.length=e.length=64;for(var f=0;64>f;++f)b[f]=e[f]=null}return c},ee=a=>{O=de[a];k.Pi=P=O&&O.Mi;return!(a&&!P)},Ve=a=>{a||(a=O);if(!a.il){a.il=!0;var b=a.Mi;ve(b);we(b);xe(b);ye(b);ze(b);2<=a.version&&(b.Ni=b.getExtension("EXT_disjoint_timer_query_webgl2"));if(2>a.version||!b.Ni)b.Ni=b.getExtension("EXT_disjoint_timer_query");
b.ql=b.getExtension("WEBGL_multi_draw");(b.getSupportedExtensions()||[]).forEach(c=>{c.includes("lose_context")||c.includes("debug")||b.getExtension(c)})}},be={},Qe,O,Te,We=[],Xe=(a,b)=>{We.length=0;for(var c;c=w[a++];){var d=105!=c;d&=112!=c;b+=d&&b%8?4:0;We.push(112==c?G[b>>2]:105==c?E[b>>2]:sb[b>>3]);b+=d?8:4}return We},Ye=(a,b,c)=>{b=Xe(b,c);return Wb[a].apply(null,b)},Ze={},$e=0;function af(){var a=$e;$e++;return a}var df=a=>{var b=bf();a=a();cf(b);return a},ef=0;
function ff(){for(var a=gf.length-1;0<=a;--a)hf(a);gf=[];jf=[]}var jf=[];function kf(a,b,c){function d(g,h){if(g.length!=h.length)return!1;for(var n in g)if(g[n]!=h[n])return!1;return!0}for(var e in jf){var f=jf[e];if(f.lk==a&&d(f.tk,c))return}jf.push({lk:a,Kk:b,tk:c});jf.sort((g,h)=>g.Kk<h.Kk)}function lf(a){for(var b=0;b<jf.length;++b)jf[b].lk==a&&(jf.splice(b,1),--b)}function mf(){return navigator.userActivation?navigator.userActivation.isActive:ef&&nf.rj}
function of(){if(mf())for(var a=0;a<jf.length;++a){var b=jf[a];jf.splice(a,1);--a;b.lk.apply(null,b.tk)}}var gf=[];function hf(a){var b=gf[a];b.target.removeEventListener(b.Gi,b.al,b.Ji);gf.splice(a,1)}function pf(a){function b(d){++ef;nf=a;of();a.Li(d);of();--ef}if(!a.target)return-4;if(a.Ki)a.al=b,a.target.addEventListener(a.Gi,b,a.Ji),gf.push(a),qf||(xb.push(ff),qf=!0);else for(var c=0;c<gf.length;++c)gf[c].target==a.target&&gf[c].Gi==a.Gi&&hf(c--);return 0}
function rf(a){return a?a==window?"#window":a==screen?"#screen":a&&a.nodeName?a.nodeName:"":""}function sf(){return document.fullscreenEnabled||document.webkitFullscreenEnabled}
var tf={},qf,nf,uf,vf,wf,xf,yf,zf,Af,Bf,Cf,Df,Ef,Ff,Gf={},Hf=[0,"undefined"!=typeof document?document:0,"undefined"!=typeof window?window:0],If=a=>{a=2<a?a?x(w,a):"":a;return Hf[a]||("undefined"!=typeof document?document.querySelector(a):void 0)},Jf=(a,b,c)=>{a=If(a);if(!a)return-4;E[b>>2]=a.width;E[c>>2]=a.height},Lf=a=>{var b=aa(a)+1,c=Kf(b);t(a,w,c,b);return c},Mf=a=>df(()=>{var b=Kf(8),c=b+4,d=Lf(a.id);Jf(d,b,c);return[E[b>>2],E[c>>2]]}),Nf=(a,b,c)=>{a=If(a);if(!a)return-4;a.width=b;a.height=
c;return 0},Of=(a,b,c)=>{a.Ql?df(()=>{var d=Lf(a.id);Nf(d,b,c)}):(a.width=b,a.height=c)},Pf=a=>{function b(){document.fullscreenElement||document.webkitFullscreenElement||(document.removeEventListener("fullscreenchange",b),document.removeEventListener("webkitfullscreenchange",b),Of(a,d,e),a.style.width=f,a.style.height=g,a.style.backgroundColor=h,n||(document.body.style.backgroundColor="white"),document.body.style.backgroundColor=n,a.style.paddingLeft=p,a.style.paddingRight=r,a.style.paddingTop=u,
a.style.paddingBottom=v,a.style.marginLeft=q,a.style.marginRight=z,a.style.marginTop=B,a.style.marginBottom=J,document.body.style.margin=R,document.documentElement.style.overflow=da,document.body.scroll=F,a.style.$i=U,a.qj&&a.qj.Mi.viewport(0,0,d,e),Gf.Bj&&M(Gf.Bj)(37,0,Gf.wk))}var c=Mf(a),d=c[0],e=c[1],f=a.style.width,g=a.style.height,h=a.style.backgroundColor,n=document.body.style.backgroundColor,p=a.style.paddingLeft,r=a.style.paddingRight,u=a.style.paddingTop,v=a.style.paddingBottom,q=a.style.marginLeft,
z=a.style.marginRight,B=a.style.marginTop,J=a.style.marginBottom,R=document.body.style.margin,da=document.documentElement.style.overflow,F=document.body.scroll,U=a.style.$i;document.addEventListener("fullscreenchange",b);document.addEventListener("webkitfullscreenchange",b)},Qf=(a,b,c)=>{a.style.paddingLeft=a.style.paddingRight=c+"px";a.style.paddingTop=a.style.paddingBottom=b+"px"},Rf=a=>0>Hf.indexOf(a)?a.getBoundingClientRect():{left:0,top:0},Sf=(a,b)=>{if(0!=b.hk||0!=b.Qj){Pf(a);var c=b.vl?innerWidth:
screen.width,d=b.vl?innerHeight:screen.height,e=Rf(a),f=e.width;e=e.height;var g=Mf(a),h=g[0];g=g[1];3==b.hk?(Qf(a,(d-e)/2,(c-f)/2),c=f,d=e):2==b.hk&&(c*g<h*d?(f=g*c/h,Qf(a,(d-f)/2,0),d=f):(f=h*d/g,Qf(a,0,(c-f)/2),c=f));a.style.backgroundColor||(a.style.backgroundColor="black");document.body.style.backgroundColor||(document.body.style.backgroundColor="black");a.style.width=c+"px";a.style.height=d+"px";1==b.cl&&(a.style.$i="optimizeSpeed",a.style.$i="-moz-crisp-edges",a.style.$i="-o-crisp-edges",a.style.$i=
"-webkit-optimize-contrast",a.style.$i="optimize-contrast",a.style.$i="crisp-edges",a.style.$i="pixelated");f=2==b.Qj?devicePixelRatio:1;0!=b.Qj&&(c=c*f|0,d=d*f|0,Of(a,c,d),a.qj&&a.qj.Mi.viewport(0,0,c,d))}if(a.requestFullscreen)a.requestFullscreen();else if(a.webkitRequestFullscreen)a.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT);else return sf()?-3:-1;Gf=b;b.Bj&&M(b.Bj)(37,0,b.wk);return 0},Tf=a=>{if(a.requestPointerLock)a.requestPointerLock();else return document.body.requestPointerLock?
-3:-1;return 0},Uf=(a,b)=>{sb[a>>3]=b.timestamp;for(var c=0;c<b.axes.length;++c)sb[a+8*c+16>>3]=b.axes[c];for(c=0;c<b.buttons.length;++c)sb[a+8*c+528>>3]="object"==typeof b.buttons[c]?b.buttons[c].value:b.buttons[c];for(c=0;c<b.buttons.length;++c)E[a+4*c+1040>>2]="object"==typeof b.buttons[c]?b.buttons[c].pressed:1==b.buttons[c];E[a+1296>>2]=b.connected;E[a+1300>>2]=b.index;E[a+8>>2]=b.axes.length;E[a+12>>2]=b.buttons.length;t(b.id,w,a+1304,64);t(b.mapping,w,a+1368,64)};
function Vf(a){P.activeTexture(a)}var Wf=(a,b)=>{P.attachShader(T[a],Ge[b])},Xf=(a,b)=>{34962==a?P.lj=b:34963==a&&(P.tj=b);35051==a?P.Sj=b:35052==a&&(P.Qi=b);P.bindBuffer(a,Be[b])},Yf=(a,b)=>{P.bindFramebuffer(a,De[b])},Zf=(a,b)=>{P.bindRenderbuffer(a,Ee[b])},$f=(a,b)=>{P.bindTexture(a,Fe[b])},ag=a=>{P.bindVertexArray(He[a]);a=P.getParameter(34965);P.tj=a?a.name|0:0};function bg(a,b){P.blendEquationSeparate(a,b)}function cg(a,b){P.blendFunc(a,b)}function dg(a,b,c,d){P.blendFuncSeparate(a,b,c,d)}
var eg=(a,b,c,d)=>{2<=O.version?c&&b?P.bufferData(a,w,d,c,b):P.bufferData(a,b,d):P.bufferData(a,c?w.subarray(c,c+b):b,d)};function fg(a){return P.checkFramebufferStatus(a)}function gg(a){P.clear(a)}function hg(a,b,c,d){P.clearColor(a,b,c,d)}function ig(a){P.clearDepth(a)}function jg(a){P.clearStencil(a)}
var kg=(a,b,c,d)=>{P.colorMask(!!a,!!b,!!c,!!d)},lg=a=>{P.compileShader(Ge[a])},mg=(a,b,c,d,e,f,g,h)=>{2<=O.version?P.Qi||!g?P.compressedTexImage2D(a,b,c,d,e,f,g,h):P.compressedTexImage2D(a,b,c,d,e,f,w,h,g):P.compressedTexImage2D(a,b,c,d,e,f,h?w.subarray(h,h+g):null)},ng=()=>{var a=Re(T),b=P.createProgram();b.name=a;b.Fj=b.Dj=b.Ej=0;b.nk=1;T[a]=b;return a},og=a=>{var b=Re(Ge);Ge[b]=P.createShader(a);return b},pg=(a,b)=>{for(var c=0;c<a;c++){var d=E[b+4*c>>2],e=Be[d];e&&(P.deleteBuffer(e),e.name=0,
Be[d]=null,d==P.lj&&(P.lj=0),d==P.tj&&(P.tj=0),d==P.Sj&&(P.Sj=0),d==P.Qi&&(P.Qi=0))}},qg=(a,b)=>{for(var c=0;c<a;++c){var d=E[b+4*c>>2],e=De[d];e&&(P.deleteFramebuffer(e),e.name=0,De[d]=null)}},rg=a=>{if(a){var b=T[a];b?(P.deleteProgram(b),b.name=0,T[a]=null):V(1281)}},sg=(a,b)=>{for(var c=0;c<a;c++){var d=E[b+4*c>>2],e=Ee[d];e&&(P.deleteRenderbuffer(e),e.name=0,Ee[d]=null)}},tg=a=>{if(a){var b=Ge[a];b?(P.deleteShader(b),Ge[a]=null):V(1281)}},ug=(a,b)=>{for(var c=0;c<a;c++){var d=E[b+4*c>>2],e=Fe[d];
e&&(P.deleteTexture(e),e.name=0,Fe[d]=null)}},vg=(a,b)=>{for(var c=0;c<a;c++){var d=E[b+4*c>>2];P.deleteVertexArray(He[d]);He[d]=null}};function wg(a){P.depthFunc(a)}var xg=a=>{P.depthMask(!!a)};function yg(a,b){P.depthRange(a,b)}function zg(a){P.disable(a)}
var Ag=a=>{O.Yi[a].enabled=!1;P.disableVertexAttribArray(a)},Bg=(a,b,c)=>{Se(b+c);P.drawArrays(a,b,c);Te&&P.bindBuffer(34962,Be[P.lj])},Cg=(a,b,c,d)=>{P.drawArraysInstanced(a,b,c,d)},Dg=[],Eg=(a,b)=>{for(var c=Dg[a],d=0;d<a;d++)c[d]=E[b+4*d>>2];P.drawBuffers(c)},Fg=(a,b,c,d)=>{if(!P.tj){var e=1*Me[c-5120]*b;var f=32-Math.clz32(0===e?0:e-1);var g=O.oj[f];g?f=g:(g=P.getParameter(34965),O.oj[f]=P.createBuffer(),P.bindBuffer(34963,O.oj[f]),P.bufferData(34963,1<<f,35048),P.bindBuffer(34963,g),f=O.oj[f]);
P.bindBuffer(34963,f);P.bufferSubData(34963,0,w.subarray(d,d+e));d=0}Se(b);P.drawElements(a,b,c,d);Te&&P.bindBuffer(34962,Be[P.lj]);P.tj||P.bindBuffer(34963,null)},Gg=(a,b,c,d,e)=>{P.drawElementsInstanced(a,b,c,d,e)};function Hg(a){P.enable(a)}var Ig=a=>{O.Yi[a].enabled=!0;P.enableVertexAttribArray(a)};function Jg(){P.flush()}
var Kg=a=>{switch(a){case 34962:a=34964;break;case 34963:a=34965;break;case 35051:a=35053;break;case 35052:a=35055;break;case 35982:a=35983;break;case 36662:a=36662;break;case 36663:a=36663;break;case 35345:a=35368}return(a=P.getParameter(a))?a.name|0:0},Lg=a=>{switch(a){case 34962:case 34963:case 36662:case 36663:case 35051:case 35052:case 35882:case 35982:case 35345:return!0;default:return!1}},Mg=(a,b,c,d)=>{P.framebufferRenderbuffer(a,b,c,Ee[d])},Ng=(a,b,c,d,e)=>{P.framebufferTexture2D(a,b,c,Fe[d],
e)};function Og(a){P.frontFace(a)}var Pg=(a,b,c,d)=>{for(var e=0;e<a;e++){var f=P[c](),g=f&&Re(d);f?(f.name=g,d[g]=f):V(1282);E[b+4*e>>2]=g}},Qg=(a,b)=>{Pg(a,b,"createBuffer",Be)},Rg=(a,b)=>{Pg(a,b,"createFramebuffer",De)},Sg=(a,b)=>{Pg(a,b,"createRenderbuffer",Ee)},Tg=(a,b)=>{Pg(a,b,"createTexture",Fe)};function Ug(a,b){Pg(a,b,"createVertexArray",He)}
var Vg=(a,b,c,d,e,f,g,h)=>{b=T[b];if(a=P[a](b,c))d=h&&t(a.name,w,h,d),e&&(E[e>>2]=d),f&&(E[f>>2]=a.size),g&&(E[g>>2]=a.type)},Wg=(a,b,c,d,e,f,g)=>{Vg("getActiveUniform",a,b,c,d,e,f,g)},Xg=(a,b)=>P.getAttribLocation(T[a],b?x(w,b):""),Yg=(a,b)=>{G[a>>2]=b;G[a+4>>2]=(b-G[a>>2])/4294967296},Zg=(a,b,c)=>{if(b){var d=void 0;switch(a){case 36346:d=1;break;case 36344:0!=c&&1!=c&&V(1280);return;case 34814:case 36345:d=0;break;case 34466:var e=P.getParameter(34467);d=e?e.length:0;break;case 33309:if(2>O.version){V(1282);
return}d=2*(P.getSupportedExtensions()||[]).length;break;case 33307:case 33308:if(2>O.version){V(1280);return}d=33307==a?3:0}if(void 0===d)switch(e=P.getParameter(a),typeof e){case "number":d=e;break;case "boolean":d=e?1:0;break;case "string":V(1280);return;case "object":if(null===e)switch(a){case 34964:case 35725:case 34965:case 36006:case 36007:case 32873:case 34229:case 36662:case 36663:case 35053:case 35055:case 36010:case 35097:case 35869:case 32874:case 36389:case 35983:case 35368:case 34068:d=
0;break;default:V(1280);return}else{if(e instanceof Float32Array||e instanceof Uint32Array||e instanceof Int32Array||e instanceof Array){for(a=0;a<e.length;++a)switch(c){case 0:E[b+4*a>>2]=e[a];break;case 2:H[b+4*a>>2]=e[a];break;case 4:D[b+a>>0]=e[a]?1:0}return}try{d=e.name|0}catch(f){V(1280);l("GL_INVALID_ENUM in glGet"+c+"v: Unknown object returned from WebGL getParameter("+a+")! (error: "+f+")");return}}break;default:V(1280);l("GL_INVALID_ENUM in glGet"+c+"v: Native code calling glGet"+c+"v("+
a+") and it returns "+e+" of type "+typeof e+"!");return}switch(c){case 1:Yg(b,d);break;case 0:E[b>>2]=d;break;case 2:H[b>>2]=d;break;case 4:D[b>>0]=d?1:0}}else V(1281)},$g=()=>{var a=P.getError()||Qe;Qe=0;return a},ah=(a,b)=>{Zg(a,b,2)},bh=(a,b,c,d)=>{if(c){b=P.getIndexedParameter(a,b);switch(typeof b){case "boolean":a=b?1:0;break;case "number":a=b;break;case "object":if(null===b)switch(a){case 35983:case 35368:a=0;break;default:V(1280);return}else if(b instanceof WebGLBuffer)a=b.name|0;else{V(1280);
return}break;default:V(1280);return}switch(d){case 1:Yg(c,a);break;case 0:E[c>>2]=a;break;case 2:H[c>>2]=a;break;case 4:D[c>>0]=a?1:0;break;default:throw"internal emscriptenWebGLGetIndexed() error, bad type: "+d;}}else V(1281)},ch=(a,b)=>{Zg(a,b,0)},dh=(a,b,c,d)=>{a=P.getProgramInfoLog(T[a]);null===a&&(a="(unknown error)");b=0<b&&d?t(a,w,d,b):0;c&&(E[c>>2]=b)},eh=(a,b,c)=>{if(c)if(a>=Ae)V(1281);else if(a=T[a],35716==b)a=P.getProgramInfoLog(a),null===a&&(a="(unknown error)"),E[c>>2]=a.length+1;else if(35719==
b){if(!a.Fj)for(b=0;b<P.getProgramParameter(a,35718);++b)a.Fj=Math.max(a.Fj,P.getActiveUniform(a,b).name.length+1);E[c>>2]=a.Fj}else if(35722==b){if(!a.Dj)for(b=0;b<P.getProgramParameter(a,35721);++b)a.Dj=Math.max(a.Dj,P.getActiveAttrib(a,b).name.length+1);E[c>>2]=a.Dj}else if(35381==b){if(!a.Ej)for(b=0;b<P.getProgramParameter(a,35382);++b)a.Ej=Math.max(a.Ej,P.getActiveUniformBlockName(a,b).length+1);E[c>>2]=a.Ej}else E[c>>2]=P.getProgramParameter(a,b);else V(1281)},fh=(a,b,c)=>{if(c){a=Ie[a];b=2>
O.version?P.Ni.getQueryObjectEXT(a,b):P.getQueryParameter(a,b);var d;"boolean"==typeof b?d=b?1:0:d=b;Yg(c,d)}else V(1281)},gh=(a,b,c)=>{if(c){a=P.Ni.getQueryObjectEXT(Ie[a],b);var d;"boolean"==typeof a?d=a?1:0:d=a;E[c>>2]=d}else V(1281)},hh=(a,b,c,d)=>{a=P.getShaderInfoLog(Ge[a]);null===a&&(a="(unknown error)");b=0<b&&d?t(a,w,d,b):0;c&&(E[c>>2]=b)},ih=(a,b,c)=>{c?35716==b?(a=P.getShaderInfoLog(Ge[a]),null===a&&(a="(unknown error)"),E[c>>2]=a?a.length+1:0):35720==b?(a=P.getShaderSource(Ge[a]),E[c>>
2]=a?a.length+1:0):E[c>>2]=P.getShaderParameter(Ge[a],b):V(1281)},jh=a=>{var b=Ne[a];if(!b){switch(a){case 7939:b=P.getSupportedExtensions()||[];b=b.concat(b.map(d=>"GL_"+d));b=y(b.join(" "));break;case 7936:case 7937:case 37445:case 37446:(b=P.getParameter(a))||V(1280);b=b&&y(b);break;case 7938:b=P.getParameter(7938);b=2<=O.version?"OpenGL ES 3.0 ("+b+")":"OpenGL ES 2.0 ("+b+")";b=y(b);break;case 35724:b=P.getParameter(35724);var c=b.match(/^WebGL GLSL ES ([0-9]\.[0-9][0-9]?)(?:$| .*)/);null!==c&&
(3==c[1].length&&(c[1]+="0"),b="OpenGL ES GLSL ES "+c[1]+" ("+b+")");b=y(b);break;default:V(1280)}Ne[a]=b}return b},kh=a=>"]"==a.slice(-1)&&a.lastIndexOf("["),lh=a=>{var b=a.xj,c=a.Nk,d;if(!b)for(a.xj=b={},a.Mk={},d=0;d<P.getProgramParameter(a,35718);++d){var e=P.getActiveUniform(a,d);var f=e.name;e=e.size;var g=kh(f);g=0<g?f.slice(0,g):f;var h=a.nk;a.nk+=e;c[g]=[e,h];for(f=0;f<e;++f)b[h]=f,a.Mk[h++]=g}},mh=(a,b)=>{b=b?x(w,b):"";if(a=T[a]){lh(a);var c=a.xj,d=0,e=b,f=kh(b);0<f&&(d=parseInt(b.slice(f+
1))>>>0,e=b.slice(0,f));if((e=a.Nk[e])&&d<e[0]&&(d+=e[1],c[d]=c[d]||P.getUniformLocation(a,b)))return d}else V(1281);return-1},W=a=>{var b=P.Vk;if(b){var c=b.xj[a];"number"==typeof c&&(b.xj[a]=c=P.getUniformLocation(b,b.Mk[a]+(0<c?"["+c+"]":"")));return c}V(1282)},nh=(a,b,c,d)=>{if(c)if(a=T[a],lh(a),a=P.getUniform(a,W(b)),"number"==typeof a||"boolean"==typeof a)switch(d){case 0:E[c>>2]=a;break;case 2:H[c>>2]=a}else for(b=0;b<a.length;b++)switch(d){case 0:E[c+4*b>>2]=a[b];break;case 2:H[c+4*b>>2]=
a[b]}else V(1281)},oh=(a,b,c,d)=>{if(c)if(O.Yi[a].enabled&&l("glGetVertexAttrib*v on client-side array: not supported, bad data returned"),a=P.getVertexAttrib(a,b),34975==b)E[c>>2]=a&&a.name;else if("number"==typeof a||"boolean"==typeof a)switch(d){case 0:E[c>>2]=a;break;case 2:H[c>>2]=a;break;case 5:E[c>>2]=Math.fround(a)}else for(b=0;b<a.length;b++)switch(d){case 0:E[c+4*b>>2]=a[b];break;case 2:H[c+4*b>>2]=a[b];break;case 5:E[c+4*b>>2]=Math.fround(a[b])}else V(1281)},ph=(a,b,c)=>{oh(a,b,c,0)},qh=
a=>(a=He[a])?P.isVertexArray(a):0,rh=a=>{a=T[a];P.linkProgram(a);a.xj=0;a.Nk={}},sh=(a,b)=>{3317==a&&(Pe=b);P.pixelStorei(a,b)},th=a=>{a-=5120;return 0==a?D:1==a?w:2==a?qb:4==a?E:6==a?H:5==a||28922==a||28520==a||30779==a||30782==a?G:rb},uh=(a,b,c,d,e)=>{a=th(a);var f=31-Math.clz32(a.BYTES_PER_ELEMENT),g=Pe;return a.subarray(e>>f,e+d*(c*({5:3,6:4,8:2,29502:3,29504:4,26917:2,26918:2,29846:3,29847:4}[b-6402]||1)*(1<<f)+g-1&-g)>>f)},vh=(a,b,c,d,e,f,g)=>{if(2<=O.version)if(P.Sj)P.readPixels(a,b,c,d,e,
f,g);else{var h=th(f);P.readPixels(a,b,c,d,e,f,h,g>>31-Math.clz32(h.BYTES_PER_ELEMENT))}else(g=uh(f,e,c,d,g))?P.readPixels(a,b,c,d,e,f,g):V(1280)};function wh(a,b,c,d){P.renderbufferStorage(a,b,c,d)}function xh(a,b,c,d){P.scissor(a,b,c,d)}var yh=(a,b,c,d)=>{for(var e="",f=0;f<b;++f){var g=d?E[d+4*f>>2]:-1;e+=td(E[c+4*f>>2],0>g?void 0:g)}P.shaderSource(Ge[a],e)};function zh(a,b,c){P.stencilFunc(a,b,c)}function Ah(a){P.stencilMask(a)}function Bh(a,b,c){P.stencilOp(a,b,c)}
var Ch=(a,b,c,d,e,f,g,h,n)=>{if(2<=O.version)if(P.Qi)P.texImage2D(a,b,c,d,e,f,g,h,n);else if(n){var p=th(h);P.texImage2D(a,b,c,d,e,f,g,h,p,n>>31-Math.clz32(p.BYTES_PER_ELEMENT))}else P.texImage2D(a,b,c,d,e,f,g,h,null);else P.texImage2D(a,b,c,d,e,f,g,h,n?uh(h,g,d,e,n):null)};function Dh(a,b,c){P.texParameterf(a,b,c)}
var Eh=(a,b,c,d,e,f,g,h,n)=>{if(2<=O.version)if(P.Qi)P.texSubImage2D(a,b,c,d,e,f,g,h,n);else if(n){var p=th(h);P.texSubImage2D(a,b,c,d,e,f,g,h,p,n>>31-Math.clz32(p.BYTES_PER_ELEMENT))}else P.texSubImage2D(a,b,c,d,e,f,g,h,null);else p=null,n&&(p=uh(h,g,e,f,n)),P.texSubImage2D(a,b,c,d,e,f,g,h,p)},Fh=(a,b)=>{P.uniform1f(W(a),b)},Gh=[],Hh=(a,b,c)=>{if(2<=O.version)b&&P.uniform1fv(W(a),H,c>>2,b);else{if(288>=b)for(var d=Gh[b-1],e=0;e<b;++e)d[e]=H[c+4*e>>2];else d=H.subarray(c>>2,c+4*b>>2);P.uniform1fv(W(a),
d)}},Ih=(a,b)=>{P.uniform1i(W(a),b)},Jh=[],Kh=(a,b,c)=>{if(2<=O.version)b&&P.uniform1iv(W(a),E,c>>2,b);else{if(288>=b)for(var d=Jh[b-1],e=0;e<b;++e)d[e]=E[c+4*e>>2];else d=E.subarray(c>>2,c+4*b>>2);P.uniform1iv(W(a),d)}},Lh=(a,b,c)=>{if(2<=O.version)b&&P.uniform2fv(W(a),H,c>>2,2*b);else{if(144>=b)for(var d=Gh[2*b-1],e=0;e<2*b;e+=2)d[e]=H[c+4*e>>2],d[e+1]=H[c+(4*e+4)>>2];else d=H.subarray(c>>2,c+8*b>>2);P.uniform2fv(W(a),d)}},Mh=(a,b,c)=>{if(2<=O.version)b&&P.uniform2iv(W(a),E,c>>2,2*b);else{if(144>=
b)for(var d=Jh[2*b-1],e=0;e<2*b;e+=2)d[e]=E[c+4*e>>2],d[e+1]=E[c+(4*e+4)>>2];else d=E.subarray(c>>2,c+8*b>>2);P.uniform2iv(W(a),d)}},Nh=(a,b,c)=>{if(2<=O.version)b&&P.uniform3fv(W(a),H,c>>2,3*b);else{if(96>=b)for(var d=Gh[3*b-1],e=0;e<3*b;e+=3)d[e]=H[c+4*e>>2],d[e+1]=H[c+(4*e+4)>>2],d[e+2]=H[c+(4*e+8)>>2];else d=H.subarray(c>>2,c+12*b>>2);P.uniform3fv(W(a),d)}},Oh=(a,b,c)=>{if(2<=O.version)b&&P.uniform3iv(W(a),E,c>>2,3*b);else{if(96>=b)for(var d=Jh[3*b-1],e=0;e<3*b;e+=3)d[e]=E[c+4*e>>2],d[e+1]=E[c+
(4*e+4)>>2],d[e+2]=E[c+(4*e+8)>>2];else d=E.subarray(c>>2,c+12*b>>2);P.uniform3iv(W(a),d)}},Ph=(a,b,c)=>{if(2<=O.version)b&&P.uniform4fv(W(a),H,c>>2,4*b);else{if(72>=b){var d=Gh[4*b-1],e=H;c>>=2;for(var f=0;f<4*b;f+=4){var g=c+f;d[f]=e[g];d[f+1]=e[g+1];d[f+2]=e[g+2];d[f+3]=e[g+3]}}else d=H.subarray(c>>2,c+16*b>>2);P.uniform4fv(W(a),d)}},Qh=(a,b,c)=>{if(2<=O.version)b&&P.uniform4iv(W(a),E,c>>2,4*b);else{if(72>=b)for(var d=Jh[4*b-1],e=0;e<4*b;e+=4)d[e]=E[c+4*e>>2],d[e+1]=E[c+(4*e+4)>>2],d[e+2]=E[c+
(4*e+8)>>2],d[e+3]=E[c+(4*e+12)>>2];else d=E.subarray(c>>2,c+16*b>>2);P.uniform4iv(W(a),d)}},Rh=(a,b,c,d)=>{if(2<=O.version)b&&P.uniformMatrix2fv(W(a),!!c,H,d>>2,4*b);else{if(72>=b)for(var e=Gh[4*b-1],f=0;f<4*b;f+=4)e[f]=H[d+4*f>>2],e[f+1]=H[d+(4*f+4)>>2],e[f+2]=H[d+(4*f+8)>>2],e[f+3]=H[d+(4*f+12)>>2];else e=H.subarray(d>>2,d+16*b>>2);P.uniformMatrix2fv(W(a),!!c,e)}},Sh=(a,b,c,d)=>{if(2<=O.version)b&&P.uniformMatrix3fv(W(a),!!c,H,d>>2,9*b);else{if(32>=b)for(var e=Gh[9*b-1],f=0;f<9*b;f+=9)e[f]=H[d+
4*f>>2],e[f+1]=H[d+(4*f+4)>>2],e[f+2]=H[d+(4*f+8)>>2],e[f+3]=H[d+(4*f+12)>>2],e[f+4]=H[d+(4*f+16)>>2],e[f+5]=H[d+(4*f+20)>>2],e[f+6]=H[d+(4*f+24)>>2],e[f+7]=H[d+(4*f+28)>>2],e[f+8]=H[d+(4*f+32)>>2];else e=H.subarray(d>>2,d+36*b>>2);P.uniformMatrix3fv(W(a),!!c,e)}},Th=(a,b,c,d)=>{if(2<=O.version)b&&P.uniformMatrix4fv(W(a),!!c,H,d>>2,16*b);else{if(18>=b){var e=Gh[16*b-1],f=H;d>>=2;for(var g=0;g<16*b;g+=16){var h=d+g;e[g]=f[h];e[g+1]=f[h+1];e[g+2]=f[h+2];e[g+3]=f[h+3];e[g+4]=f[h+4];e[g+5]=f[h+5];e[g+
6]=f[h+6];e[g+7]=f[h+7];e[g+8]=f[h+8];e[g+9]=f[h+9];e[g+10]=f[h+10];e[g+11]=f[h+11];e[g+12]=f[h+12];e[g+13]=f[h+13];e[g+14]=f[h+14];e[g+15]=f[h+15]}}else e=H.subarray(d>>2,d+64*b>>2);P.uniformMatrix4fv(W(a),!!c,e)}},Uh=a=>{a=T[a];P.useProgram(a);P.Vk=a},Vh=(a,b)=>{P.vertexAttribDivisor(a,b)},Wh=(a,b,c,d,e,f)=>{var g=O.Yi[a];P.lj?(g.sj=!1,P.vertexAttribPointer(a,b,c,!!d,e,f)):(g.size=b,g.type=c,g.ak=d,g.Kj=e,g.uj=f,g.sj=!0,g.pk=function(h,n,p,r,u,v){this.vertexAttribPointer(h,n,p,r,u,v)})};
function Xh(a,b,c,d){P.viewport(a,b,c,d)}
var Yh=(a,b)=>{if(!sf())return-1;a=If(a);return a?a.requestFullscreen||a.webkitRequestFullscreen?mf()?Sf(a,b):b.Zk?(kf(Sf,1,[a,b]),1):-2:-3:-4},Zh=(a,b)=>{var c={target:If(2),Gi:"beforeunload",Ki:b,Li:(d=event)=>{var e=M(b)(28,0,a);e&&(e=e?x(w,e):"");if(e)return d.preventDefault(),d.returnValue=e},Ji:!0};return pf(c)},$h=(a,b,c,d,e,f)=>{vf||(vf=m(256));a={target:If(a),Gi:f,Ki:d,Li:(g=event)=>{var h=g.target.id?g.target.id:"",n=vf;t(rf(g.target),w,n+0,128);t(h,w,n+128,128);M(d)(e,n,b)&&g.preventDefault()},
Ji:c};return pf(a)},ai=(a,b,c,d,e)=>{xf||(xf=m(280));return pf({target:a,Gi:e,Ki:d,Li:(f=event)=>{var g=xf,h=document.fullscreenElement||document.mozFullScreenElement||document.webkitFullscreenElement||document.msFullscreenElement,n=!!h;E[g>>2]=n;E[g+4>>2]=sf();var p=n?h:wf,r=p&&p.id?p.id:"";t(rf(p),w,g+8,128);t(r,w,g+136,128);E[g+264>>2]=p?p.clientWidth:0;E[g+268>>2]=p?p.clientHeight:0;E[g+272>>2]=screen.width;E[g+276>>2]=screen.height;n&&(wf=h);M(d)(19,g,b)&&f.preventDefault()},Ji:c})},bi=(a,b,
c,d,e)=>{yf||(yf=m(1432));b={target:If(2),rj:!0,Gi:e,Ki:c,Li:(f=event)=>{var g=yf;Uf(g,f.gamepad);M(c)(d,g,a)&&f.preventDefault()},Ji:b};return pf(b)},ci=(a,b,c,d,e,f)=>{zf||(zf=m(176));a={target:If(a),rj:!0,Gi:f,Ki:d,Li:g=>{var h=zf;sb[h>>3]=g.timeStamp;var n=h>>2;E[n+2]=g.location;E[n+3]=g.ctrlKey;E[n+4]=g.shiftKey;E[n+5]=g.altKey;E[n+6]=g.metaKey;E[n+7]=g.repeat;E[n+8]=g.charCode;E[n+9]=g.keyCode;E[n+10]=g.which;t(g.key||"",w,h+44,32);t(g.code||"",w,h+76,32);t(g.char||"",w,h+108,32);t(g.locale||
"",w,h+140,32);M(d)(e,h,b)&&g.preventDefault()},Ji:c};return pf(a)},di=(a,b,c)=>{sb[a>>3]=b.timeStamp;a>>=2;E[a+2]=b.screenX;E[a+3]=b.screenY;E[a+4]=b.clientX;E[a+5]=b.clientY;E[a+6]=b.ctrlKey;E[a+7]=b.shiftKey;E[a+8]=b.altKey;E[a+9]=b.metaKey;qb[2*a+20]=b.button;qb[2*a+21]=b.buttons;E[a+11]=b.movementX;E[a+12]=b.movementY;c=Rf(c);E[a+13]=b.clientX-c.left;E[a+14]=b.clientY-c.top},ei=(a,b,c,d,e,f)=>{Af||(Af=m(72));a=If(a);return pf({target:a,rj:"mousemove"!=f&&"mouseenter"!=f&&"mouseleave"!=f,Gi:f,
Ki:d,Li:(g=event)=>{di(Af,g,a);M(d)(e,Af,b)&&g.preventDefault()},Ji:c})},fi=(a,b,c,d,e)=>{Bf||(Bf=m(260));return pf({target:a,Gi:e,Ki:d,Li:(f=event)=>{var g=Bf,h=document.pointerLockElement||document.xi||document.Oi||document.Di;E[g>>2]=!!h;var n=h&&h.id?h.id:"";t(rf(h),w,g+4,128);t(n,w,g+132,128);M(d)(20,g,b)&&f.preventDefault()},Ji:c})},gi=(a,b,c,d)=>{Cf||(Cf=m(36));a=If(a);return pf({target:a,Gi:"resize",Ki:d,Li:(e=event)=>{if(e.target==a){var f=document.body;if(f){var g=Cf;E[g>>2]=e.detail;E[g+
4>>2]=f.clientWidth;E[g+8>>2]=f.clientHeight;E[g+12>>2]=innerWidth;E[g+16>>2]=innerHeight;E[g+20>>2]=outerWidth;E[g+24>>2]=outerHeight;E[g+28>>2]=pageXOffset;E[g+32>>2]=pageYOffset;M(d)(10,g,b)&&e.preventDefault()}}},Ji:c})},hi=(a,b,c,d,e,f)=>{Df||(Df=m(1696));a=If(a);return pf({target:a,rj:"touchstart"==f||"touchend"==f,Gi:f,Ki:d,Li:g=>{for(var h,n={},p=g.touches,r=0;r<p.length;++r)h=p[r],h.Dk=h.Ik=0,n[h.identifier]=h;for(r=0;r<g.changedTouches.length;++r)h=g.changedTouches[r],h.Dk=1,n[h.identifier]=
h;for(r=0;r<g.targetTouches.length;++r)n[g.targetTouches[r].identifier].Ik=1;p=Df;sb[p>>3]=g.timeStamp;var u=p>>2;E[u+3]=g.ctrlKey;E[u+4]=g.shiftKey;E[u+5]=g.altKey;E[u+6]=g.metaKey;u+=7;var v=Rf(a),q=0;for(r in n)if(h=n[r],E[u]=h.identifier,E[u+1]=h.screenX,E[u+2]=h.screenY,E[u+3]=h.clientX,E[u+4]=h.clientY,E[u+5]=h.pageX,E[u+6]=h.pageY,E[u+7]=h.Dk,E[u+8]=h.Ik,E[u+9]=h.clientX-v.left,E[u+10]=h.clientY-v.top,u+=13,31<++q)break;E[p+8>>2]=q;M(d)(e,p,b)&&g.preventDefault()},Ji:c})},ii=(a,b,c)=>{var d=
Hf[1];Ef||(Ef=m(8));return pf({target:d,Gi:"visibilitychange",Ki:c,Li:(e=event)=>{var f=Ef,g=["hidden","visible","prerender","unloaded"].indexOf(document.visibilityState);E[f>>2]=document.hidden;E[f+4>>2]=g;M(c)(21,f,a)&&e.preventDefault()},Ji:b})},ji=(a,b,c,d,e,f)=>{a={target:If(a),Gi:f,Ki:d,Li:(g=event)=>{M(d)(e,0,b)&&g.preventDefault()},Ji:c};pf(a)},ki=(a,b,c,d)=>{Ff||(Ff=m(104));return pf({target:a,rj:!0,Gi:"wheel",Ki:d,Li:(e=event)=>{var f=Ff;di(f,e,a);sb[f+72>>3]=e.deltaX;sb[f+80>>3]=e.deltaY;
sb[f+88>>3]=e.deltaZ;E[f+96>>2]=e.deltaMode;M(d)(9,f,b)&&e.preventDefault()},Ji:c})};function li(){this.kj=[void 0];this.Ak=[]}var mi,ni;
function oi(a,b,c,d,e){function f(){var Y=0,va=0;F.response&&R&&0===G[a+12>>2]&&(va=F.response.byteLength);0<va&&(Y=m(va),w.set(new Uint8Array(F.response),Y));G[a+12>>2]=Y;Yg(a+16,va);Yg(a+24,0);(Y=F.response?F.response.byteLength:0)&&Yg(a+32,Y);rb[a+40>>1]=F.readyState;rb[a+42>>1]=F.status;F.statusText&&t(F.statusText,w,a+44,64)}var g=G[a+8>>2];if(g){var h=g?x(w,g):"",n=a+112,p=td(n+0);p||(p="GET");var r=G[n+56>>2],u=G[n+68>>2],v=G[n+72>>2];g=G[n+76>>2];var q=G[n+80>>2],z=G[n+84>>2],B=G[n+88>>2],
J=G[n+52>>2],R=!!(J&1),da=!!(J&2);J=!!(J&64);u=u?u?x(w,u):"":void 0;v=v?v?x(w,v):"":void 0;var F=new XMLHttpRequest;F.withCredentials=!!w[n+60>>0];F.open(p,h,!J,u,v);J||(F.timeout=r);F.Di=h;F.responseType="arraybuffer";q&&(h=q?x(w,q):"",F.overrideMimeType(h));if(g)for(;;){n=G[g>>2];if(!n)break;h=G[g+4>>2];if(!h)break;g+=8;n=n?x(w,n):"";h=h?x(w,h):"";F.setRequestHeader(n,h)}var U=mi.Aj(F);G[a>>2]=U;g=z&&B?w.slice(z,z+B):null;F.onload=Y=>{mi.has(U)&&(f(),200<=F.status&&300>F.status?b&&b(a,F,Y):c&&c(a,
F,Y))};F.onerror=Y=>{mi.has(U)&&(f(),c&&c(a,F,Y))};F.ontimeout=Y=>{mi.has(U)&&c&&c(a,F,Y)};F.onprogress=Y=>{if(mi.has(U)){var va=R&&da&&F.response?F.response.byteLength:0,Q=0;0<va&&R&&da&&(Q=m(va),w.set(new Uint8Array(F.response),Q));G[a+12>>2]=Q;Yg(a+16,va);Yg(a+24,Y.loaded-va);Yg(a+32,Y.total);rb[a+40>>1]=F.readyState;3<=F.readyState&&0===F.status&&0<Y.loaded&&(F.status=200);rb[a+42>>1]=F.status;F.statusText&&t(F.statusText,w,a+44,64);d&&d(a,F,Y);Q&&ca(Q)}};F.onreadystatechange=Y=>{mi.has(U)&&(rb[a+
40>>1]=F.readyState,2<=F.readyState&&(rb[a+42>>1]=F.status),e&&e(a,F,Y))};try{F.send(g)}catch(Y){c&&c(a,F,Y)}}else c(a,0,"no url specified!")}
function pi(a,b,c,d){var e=ni;if(e){var f=G[a+112+64>>2];f||(f=G[a+8>>2]);var g=f?x(w,f):"";try{var h=e.transaction(["FILES"],"readwrite").objectStore("FILES").put(b,g);h.onsuccess=()=>{rb[a+40>>1]=4;rb[a+42>>1]=200;t("OK",w,a+44,64);c(a,0,g)};h.onerror=n=>{rb[a+40>>1]=4;rb[a+42>>1]=413;t("Payload Too Large",w,a+44,64);d(a,0,n)}}catch(n){d(a,0,n)}}else d(a,0,"IndexedDB not available!")}
function qi(a,b,c){var d=ni;if(d){var e=G[a+112+64>>2];e||(e=G[a+8>>2]);e=e?x(w,e):"";try{var f=d.transaction(["FILES"],"readonly").objectStore("FILES").get(e);f.onsuccess=g=>{if(g.target.result){g=g.target.result;var h=g.byteLength||g.length,n=m(h);w.set(new Uint8Array(g),n);G[a+12>>2]=n;Yg(a+16,h);Yg(a+24,0);Yg(a+32,h);rb[a+40>>1]=4;rb[a+42>>1]=200;t("OK",w,a+44,64);b(a,0,g)}else rb[a+40>>1]=4,rb[a+42>>1]=404,t("Not Found",w,a+44,64),c(a,0,"no data")};f.onerror=g=>{rb[a+40>>1]=4;rb[a+42>>1]=404;
t("Not Found",w,a+44,64);c(a,0,g)}}catch(g){c(a,0,g)}}else c(a,0,"IndexedDB not available!")}
function ri(a,b,c){var d=ni;if(d){var e=G[a+112+64>>2];e||(e=G[a+8>>2]);e=e?x(w,e):"";try{var f=d.transaction(["FILES"],"readwrite").objectStore("FILES").delete(e);f.onsuccess=g=>{g=g.target.result;G[a+12>>2]=0;Yg(a+16,0);Yg(a+24,0);Yg(a+32,0);rb[a+40>>1]=4;rb[a+42>>1]=200;t("OK",w,a+44,64);b(a,0,g)};f.onerror=g=>{rb[a+40>>1]=4;rb[a+42>>1]=404;t("Not Found",w,a+44,64);c(a,0,g)}}catch(g){c(a,0,g)}}else c(a,0,"IndexedDB not available!")}
var si=["default","low-power","high-performance"],ti=[null],X=null,ui={},wi=()=>{if(!vi){var a={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:("object"==typeof navigator&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:Za||"./this.program"},b;for(b in ui)void 0===ui[b]?delete a[b]:a[b]=ui[b];var c=[];for(b in a)c.push(`${b}=${a[b]}`);vi=c}return vi},vi,xi=[31,29,31,30,31,30,31,31,30,31,30,31],yi=[31,28,31,30,31,30,31,31,30,31,30,31],Pb=
(a,b,c,d)=>{var e={string:p=>{var r=0;null!==p&&void 0!==p&&0!==p&&(r=Lf(p));return r},array:p=>{var r=Kf(p.length);D.set(p,r);return r}};a=k["_"+a];var f=[],g=0;if(d)for(var h=0;h<d.length;h++){var n=e[c[h]];n?(0===g&&(g=bf()),f[h]=n(d[h])):f[h]=d[h]}c=a.apply(null,f);return c=function(p){0!==g&&cf(g);return"string"===b?p?x(w,p):"":"boolean"===b?!!p:p}(c)};
function Tc(a,b,c,d){a||(a=this);this.parent=a;this.Fi=a.Fi;this.aj=null;this.id=Jc++;this.name=b;this.mode=c;this.yi={};this.Ai={};this.rdev=d}Object.defineProperties(Tc.prototype,{read:{get:function(){return 365===(this.mode&365)},set:function(a){a?this.mode|=365:this.mode&=-366}},write:{get:function(){return 146===(this.mode&146)},set:function(a){a?this.mode|=146:this.mode&=-147}},ol:{get:function(){return C(this.mode)}},nl:{get:function(){return 8192===(this.mode&61440)}}});ld();Kc=Array(4096);
Rb(A,"/");Qb("/tmp");Qb("/home");Qb("/home/web_user");(function(){Qb("/dev");pc(259,{read:()=>0,write:(d,e,f,g)=>g});cd("/dev/null",259);oc(1280,rc);oc(1536,sc);cd("/dev/tty",1280);cd("/dev/tty1",1536);var a=new Uint8Array(1024),b=0,c=()=>{0===b&&(b=gc(a).byteLength);return a[--b]};pd("/dev","random",c);pd("/dev","urandom",c);Qb("/dev/shm");Qb("/dev/shm/tmp")})();
(function(){Qb("/proc");var a=Qb("/proc/self");Qb("/proc/self/fd");Rb({Fi(){var b=vc(a,"fd",16895,73);b.yi={lookup(c,d){var e=Yc(+d);c={parent:null,Fi:{bj:"fake"},yi:{readlink:()=>e.path}};return c.parent=c}};return b}},"/proc/self/fd")})();k.FS_createPath=nd;k.FS_createDataFile=Dc;k.FS_createPreloadedFile=Ec;k.FS_unlink=Wa;k.FS_createLazyFile=rd;k.FS_createDevice=pd;k.requestFullscreen=(a,b)=>ie(a,b);k.requestAnimationFrame=a=>Jd(a);k.setCanvasSize=(a,b,c)=>{ke(k.canvas,a,b);c||le()};
k.pauseMainLoop=()=>{Fd=null;Ld++};k.resumeMainLoop=()=>{Ld++;var a=Bd,b=Cd,c=Dd;Dd=null;Rd(c);Kd(a,b);Fd()};k.getUserMedia=()=>{window.getUserMedia||(window.getUserMedia=navigator.getUserMedia||navigator.mozGetUserMedia);window.getUserMedia(void 0)};k.createContext=(a,b,c,d)=>ae(a,b,c,d);for(var P,zi=0;32>zi;++zi)Dg.push(Array(zi));var Ai=new Float32Array(288);for(zi=0;288>zi;++zi)Gh[zi]=Ai.subarray(0,zi+1);var Bi=new Int32Array(288);for(zi=0;288>zi;++zi)Jh[zi]=Bi.subarray(0,zi+1);mi=new li;Eb("library_fetch_init");
(function(a,b){try{var c=indexedDB.open("emscripten_filesystem",1)}catch(d){b(d);return}c.onupgradeneeded=d=>{d=d.target.result;d.objectStoreNames.contains("FILES")&&d.deleteObjectStore("FILES");d.createObjectStore("FILES")};c.onsuccess=d=>a(d.target.result);c.onerror=d=>b(d)})(a=>{ni=a;Fb("library_fetch_init")},()=>{ni=!1;Fb("library_fetch_init")});
Object.assign(li.prototype,{get(a){return this.kj[a]},has(a){return void 0!==this.kj[a]},Aj(a){var b=this.Ak.pop()||this.kj.length;this.kj[b]=a;return b},dl(a){this.kj[a]=void 0;this.Ak.push(a)}});
var Ei={Sb:function(a){try{a=a?x(w,a):"";var b=Pa(a,{fj:!0});if(null===b.node)throw new N(44);if(!C(b.node.mode))throw new N(54);var c=Sc(b.node,"x");if(c)throw new N(c);ic=b.path;return 0}catch(d){if("undefined"==typeof sd||"ErrnoError"!==d.name)throw d;return-d.Ci}},Ia:function(a,b,c){wd=c;try{var d=Yc(a);switch(b){case 0:var e=xd();if(0>e)return-28;for(;Ic[e];)e++;return Zc(d,e).fd;case 1:case 2:return 0;case 3:return d.flags;case 4:return e=xd(),d.flags|=e,0;case 5:return e=xd(),qb[e+0>>1]=2,
0;case 6:case 7:return 0;case 16:case 8:return-28;case 9:return E[Ci()>>2]=28,-1;default:return-28}}catch(f){if("undefined"==typeof sd||"ErrnoError"!==f.name)throw f;return-f.Ci}},Jb:function(a,b,c){try{var d=Yc(a);d.gj||(d.gj=Na(d.path));a=0;for(var e=jd(d,0,1),f=Math.floor(e/280);f<d.gj.length&&a+280<=c;){var g=d.gj[f];if("."===g){var h=d.node.id;var n=4}else if(".."===g)h=Pa(d.path,{parent:!0}).node.id,n=4;else{var p=xc(d.node,g);h=p.id;n=8192===(p.mode&61440)?2:C(p.mode)?4:40960===(p.mode&61440)?
10:8}K=[h>>>0,(I=h,1<=+Math.abs(I)?0<I?+Math.floor(I/4294967296)>>>0:~~+Math.ceil((I-+(~~I>>>0))/4294967296)>>>0:0)];E[b+a>>2]=K[0];E[b+a+4>>2]=K[1];K=[280*(f+1)>>>0,(I=280*(f+1),1<=+Math.abs(I)?0<I?+Math.floor(I/4294967296)>>>0:~~+Math.ceil((I-+(~~I>>>0))/4294967296)>>>0:0)];E[b+a+8>>2]=K[0];E[b+a+12>>2]=K[1];qb[b+a+16>>1]=280;D[b+a+18>>0]=n;t(g,w,b+a+19,256);a+=280;f+=1}jd(d,280*f,0);return a}catch(r){if("undefined"==typeof sd||"ErrnoError"!==r.name)throw r;return-r.Ci}},Tb:function(a,b,c){wd=c;
try{var d=Yc(a);switch(b){case 21509:return d.tty?0:-59;case 21505:if(!d.tty)return-59;if(d.tty.Wi.kl){b=[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var e=xd();E[e>>2]=25856;E[e+4>>2]=5;E[e+8>>2]=191;E[e+12>>2]=35387;for(var f=0;32>f;f++)D[e+f+17>>0]=b[f]||0}return 0;case 21510:case 21511:case 21512:return d.tty?0:-59;case 21506:case 21507:case 21508:if(!d.tty)return-59;if(d.tty.Wi.ll)for(e=xd(),b=[],f=0;32>f;f++)b.push(D[e+f+17>>0]);return 0;case 21519:if(!d.tty)return-59;
e=xd();return E[e>>2]=0;case 21520:return d.tty?-28:-59;case 21531:e=xd();if(!d.Ai.jl)throw new N(59);return d.Ai.jl(d,b,e);case 21523:if(!d.tty)return-59;d.tty.Wi.ml&&(f=[24,80],e=xd(),qb[e>>1]=f[0],qb[e+2>>1]=f[1]);return 0;case 21524:return d.tty?0:-59;case 21515:return d.tty?0:-59;default:return-28}}catch(g){if("undefined"==typeof sd||"ErrnoError"!==g.name)throw g;return-g.Ci}},Nb:function(a,b){try{return a=a?x(w,a):"",vd(ed,a,b)}catch(c){if("undefined"==typeof sd||"ErrnoError"!==c.name)throw c;
return-c.Ci}},Kb:function(a,b,c){try{return b=b?x(w,b):"",b=ud(a,b),b=Ma(b),"/"===b[b.length-1]&&(b=b.substr(0,b.length-1)),Qb(b,c),0}catch(d){if("undefined"==typeof sd||"ErrnoError"!==d.name)throw d;return-d.Ci}},Ob:function(a,b,c,d){try{b=b?x(w,b):"";var e=d&256;b=ud(a,b,d&4096);return vd(e?ed:Oa,b,c)}catch(f){if("undefined"==typeof sd||"ErrnoError"!==f.name)throw f;return-f.Ci}},Fa:function(a,b,c,d){wd=d;try{b=b?x(w,b):"";b=ud(a,b);var e=d?xd():0;return fd(b,c,e).fd}catch(f){if("undefined"==typeof sd||
"ErrnoError"!==f.name)throw f;return-f.Ci}},Ib:function(a,b,c,d){try{b=b?x(w,b):"";b=ud(a,b);if(0>=d)return-28;var e=Nc(b),f=Math.min(d,aa(e)),g=D[c+f];t(e,w,c,d+1);D[c+f]=g;return f}catch(h){if("undefined"==typeof sd||"ErrnoError"!==h.name)throw h;return-h.Ci}},Fb:function(a,b,c,d){try{b=b?x(w,b):"";d=d?x(w,d):"";b=ud(a,b);d=ud(c,d);a=b;var e=dc(a),f=dc(d),g=ec(a),h=ec(d);var n=Pa(a,{parent:!0});var p=n.node;n=Pa(d,{parent:!0});var r=n.node;if(!p||!r)throw new N(44);if(p.Fi!==r.Fi)throw new N(75);
var u=xc(p,g),v=jc(a,f);if("."!==v.charAt(0))throw new N(28);v=jc(d,e);if("."!==v.charAt(0))throw new N(55);try{var q=xc(r,h)}catch(J){}if(u!==q){var z=C(u.mode),B=Wc(p,g,z);if(B)throw new N(B);if(B=q?Wc(r,h,z):Vc(r,h))throw new N(B);if(!p.yi.rename)throw new N(63);if(u.aj||q&&q.aj)throw new N(10);if(r!==p&&(B=Sc(p,"w")))throw new N(B);Rc(u);try{p.yi.rename(u,r,h)}catch(J){throw J;}finally{Qc(u)}}return 0}catch(J){if("undefined"==typeof sd||"ErrnoError"!==J.name)throw J;return-J.Ci}},Gb:function(a){try{return a=
a?x(w,a):"",Va(a),0}catch(b){if("undefined"==typeof sd||"ErrnoError"!==b.name)throw b;return-b.Ci}},Pb:function(a,b){try{return a=a?x(w,a):"",vd(Oa,a,b)}catch(c){if("undefined"==typeof sd||"ErrnoError"!==c.name)throw c;return-c.Ci}},Hb:function(a,b,c){try{return b=b?x(w,b):"",b=ud(a,b),0===c?Wa(b):512===c?Va(b):mb("Invalid flags passed to unlinkat"),0}catch(d){if("undefined"==typeof sd||"ErrnoError"!==d.name)throw d;return-d.Ci}},ch:function(a){if(mi.has(a)){var b=mi.get(a);mi.dl(a);0<b.readyState&&
4>b.readyState&&b.abort()}},ah:function(a,b,c){a=mi.get(a).getAllResponseHeaders();var d=aa(a)+1;t(a,w,b,c);return Math.min(d,c)},bh:function(a){return aa(mi.get(a).getAllResponseHeaders())+1},Qb:()=>!0,yb:function(a,b,c){a=new Date(1E3*(b+2097152>>>0<4194305-!!a?(a>>>0)+4294967296*b:NaN));E[c>>2]=a.getUTCSeconds();E[c+4>>2]=a.getUTCMinutes();E[c+8>>2]=a.getUTCHours();E[c+12>>2]=a.getUTCDate();E[c+16>>2]=a.getUTCMonth();E[c+20>>2]=a.getUTCFullYear()-1900;E[c+24>>2]=a.getUTCDay();E[c+28>>2]=(a.getTime()-
Date.UTC(a.getUTCFullYear(),0,1,0,0,0,0))/864E5|0},zb:function(a,b,c){a=new Date(1E3*(b+2097152>>>0<4194305-!!a?(a>>>0)+4294967296*b:NaN));E[c>>2]=a.getSeconds();E[c+4>>2]=a.getMinutes();E[c+8>>2]=a.getHours();E[c+12>>2]=a.getDate();E[c+16>>2]=a.getMonth();E[c+20>>2]=a.getFullYear()-1900;E[c+24>>2]=a.getDay();E[c+28>>2]=(yd(a.getFullYear())?zd:Ad)[a.getMonth()]+a.getDate()-1|0;E[c+36>>2]=-(60*a.getTimezoneOffset());b=(new Date(a.getFullYear(),6,1)).getTimezoneOffset();var d=(new Date(a.getFullYear(),
0,1)).getTimezoneOffset();E[c+32>>2]=(b!=d&&a.getTimezoneOffset()==Math.min(d,b))|0},Ab:function(a){var b=new Date(E[a+20>>2]+1900,E[a+16>>2],E[a+12>>2],E[a+8>>2],E[a+4>>2],E[a>>2],0),c=E[a+32>>2],d=b.getTimezoneOffset(),e=(new Date(b.getFullYear(),6,1)).getTimezoneOffset(),f=(new Date(b.getFullYear(),0,1)).getTimezoneOffset(),g=Math.min(f,e);0>c?E[a+32>>2]=Number(e!=f&&g==d):0<c!=(g==d)&&(e=Math.max(f,e),b.setTime(b.getTime()+6E4*((0<c?g:e)-d)));E[a+24>>2]=b.getDay();E[a+28>>2]=(yd(b.getFullYear())?
zd:Ad)[b.getMonth()]+b.getDate()-1|0;E[a>>2]=b.getSeconds();E[a+4>>2]=b.getMinutes();E[a+8>>2]=b.getHours();E[a+12>>2]=b.getDate();E[a+16>>2]=b.getMonth();E[a+20>>2]=b.getYear();a=b.getTime()/1E3;return Di((I=a,1<=+Math.abs(I)?0<I?+Math.floor(I/4294967296)>>>0:~~+Math.ceil((I-+(~~I>>>0))/4294967296)>>>0:0)),a>>>0},Bb:function(a){var b=new Date(Date.UTC(E[a+20>>2]+1900,E[a+16>>2],E[a+12>>2],E[a+8>>2],E[a+4>>2],E[a>>2],0));E[a+24>>2]=b.getUTCDay();E[a+28>>2]=(b.getTime()-Date.UTC(b.getUTCFullYear(),
0,1,0,0,0,0))/864E5|0;a=b.getTime()/1E3;return Di((I=a,1<=+Math.abs(I)?0<I?+Math.floor(I/4294967296)>>>0:~~+Math.ceil((I-+(~~I>>>0))/4294967296)>>>0:0)),a>>>0},Eb:(a,b,c)=>{function d(n){return(n=n.toTimeString().match(/\(([A-Za-z ]+)\)$/))?n[1]:"GMT"}var e=(new Date).getFullYear(),f=new Date(e,0,1),g=new Date(e,6,1);e=f.getTimezoneOffset();var h=g.getTimezoneOffset();G[a>>2]=60*Math.max(e,h);E[b>>2]=Number(e!=h);a=d(f);b=d(g);a=y(a);b=y(b);h<e?(G[c>>2]=a,G[c+4>>2]=b):(G[c>>2]=b,G[c+4>>2]=a)},i:()=>
{mb("")},uh:a=>{if(12448==a)return S=12288,1;S=12300;return 0},yh:(a,b,c,d,e)=>{if(62E3!=a)S=12296,c=0;else{if(b)for(;;){a=E[b>>2];if(12321==a)se.alpha=0<E[b+4>>2];else if(12325==a)se.depth=0<E[b+4>>2];else if(12326==a)se.stencil=0<E[b+4>>2];else if(12337==a)a=E[b+4>>2],se.antialias=0<a;else if(12338==a)a=E[b+4>>2],se.antialias=1==a;else if(12544==a)se.Wl=12547!=E[b+4>>2];else if(12344==a)break;b+=8}c&&d||e?(e&&(E[e>>2]=1),c&&0<d&&(G[c>>2]=62002),S=12288,c=1):(S=12300,c=0)}return c},lh:(a,b,c,d)=>
{if(62E3!=a)return S=12296,0;for(a=1;;){b=E[d>>2];if(12440==b)a=E[d+4>>2];else if(12344==b)break;else return S=12292,0;d+=8}if(2>a||3<a)return S=12293,0;se.Cj=a-1;se.pl=0;ue=ce(k.canvas,se);if(0!=ue)return S=12288,ee(ue),k.Bl=!0,Yd.forEach(function(e){e()}),ee(null),62004;S=12297;return 0},nh:(a,b)=>{if(62E3!=a)return S=12296,0;if(62002!=b)return S=12293,0;S=12288;return 62006},mh:(a,b)=>{if(62E3!=a)return S=12296,0;if(62004!=b)return S=12294,0;a=ue;O===de[a]&&(O=null);if("object"==typeof tf)for(var c=
de[a].Mi.canvas,d=0;d<gf.length;++d)gf[d].target!=c||hf(d--);de[a]&&de[a].Mi.canvas&&(de[a].Mi.canvas.qj=void 0);de[a]=null;S=12288;pe==b&&(pe=0);return 1},oh:(a,b)=>{if(62E3!=a)return S=12296,0;if(62006!=b)return S=12301,1;qe==b&&(qe=0);re==b&&(re=0);S=12288;return 1},zh:(a,b,c,d)=>{if(62E3!=a)return S=12296,0;if(62002!=b)return S=12293,0;if(!d)return S=12300,0;S=12288;switch(c){case 12320:return E[d>>2]=se.alpha?32:24,1;case 12321:return E[d>>2]=se.alpha?8:0,1;case 12322:return E[d>>2]=8,1;case 12323:return E[d>>
2]=8,1;case 12324:return E[d>>2]=8,1;case 12325:return E[d>>2]=se.depth?24:0,1;case 12326:return E[d>>2]=se.stencil?8:0,1;case 12327:return E[d>>2]=12344,1;case 12328:return E[d>>2]=62002,1;case 12329:return E[d>>2]=0,1;case 12330:return E[d>>2]=4096,1;case 12331:return E[d>>2]=16777216,1;case 12332:return E[d>>2]=4096,1;case 12333:return E[d>>2]=0,1;case 12334:return E[d>>2]=0,1;case 12335:return E[d>>2]=12344,1;case 12337:return E[d>>2]=se.antialias?4:0,1;case 12338:return E[d>>2]=se.antialias?
1:0,1;case 12339:return E[d>>2]=4,1;case 12340:return E[d>>2]=12344,1;case 12341:case 12342:case 12343:return E[d>>2]=-1,1;case 12345:case 12346:return E[d>>2]=0,1;case 12347:return E[d>>2]=0,1;case 12348:return E[d>>2]=1;case 12349:case 12350:return E[d>>2]=0,1;case 12351:return E[d>>2]=12430,1;case 12352:return E[d>>2]=4,1;case 12354:return E[d>>2]=0,1;default:return S=12292,0}},Va:()=>{S=12288;return 62E3},kh:()=>S,vh:(a,b,c)=>{if(62E3!=a)return S=12296,0;b&&(E[b>>2]=1);c&&(E[c>>2]=4);oe=!0;S=
12288;return 1},ph:(a,b,c,d)=>{if(62E3!=a)return S=12296,0;if(0!=d&&62004!=d)return S=12294,0;if(0!=c&&62006!=c||0!=b&&62006!=b)return S=12301,0;ee(d?ue:null);pe=d;re=b;qe=c;S=12288;return 1},jh:(a,b)=>{if(62E3!=a)return S=12296,0;S=12288;if(te[b])return te[b];switch(b){case 12371:a=y("Emscripten");break;case 12372:a=y("1.4 Emscripten EGL");break;case 12373:a=y("");break;case 12429:a=y("OpenGL_ES");break;default:return S=12300,0}return te[b]=a},qh:()=>{if(oe)if(k.Pi)if(k.Pi.isContextLost())S=12302;
else return S=12288,1;else S=12290;else S=12289;return 0},rh:(a,b)=>{if(62E3!=a)return S=12296,0;0==b?Kd(0,0):Kd(1,b);S=12288;return 1},wh:a=>{if(62E3!=a)return S=12296,0;re=qe=pe=0;oe=!1;S=12288;return 1},th:()=>{S=12288;return 1},sh:()=>{S=12288;return 1},u:(a,b,c)=>Ye(a,b,c),a:(a,b,c)=>Ye(a,b,c),d:(a,b,c)=>{b=Xe(b,c);return Wb[a].apply(null,b)},j:(a,b,c)=>Ye(a,b,c),Mh:(a,b,c,d,e,f,g,h)=>{function n(){g&&df(()=>{var v=0;r.statusText&&(v=Lf(r.statusText));M(g)(u,d,r.status,v)})}var p=a?x(w,a):"";
a=b?x(w,b):"";c=c?x(w,c):"";var r=new XMLHttpRequest;r.open(a,p,!0);r.responseType="arraybuffer";var u=af();r.onload=function(){if(200<=r.status&&300>r.status||0===r.status&&"http"!=p.substr(0,4).toLowerCase()){var v=new Uint8Array(r.response),q=m(v.length);w.set(v,q);f&&M(f)(u,d,q,v.length);e&&ca(q)}else n();delete Ze[u]};r.onerror=function(){n();delete Ze[u]};r.onprogress=function(v){h&&M(h)(u,d,v.loaded,v.lengthComputable||void 0===v.lengthComputable?v.total:0)};r.onabort=function(){delete Ze[u]};
"POST"==a?(r.setRequestHeader("Content-type","application/x-www-form-urlencoded"),r.send(c)):r.send(null);Ze[u]=r;return u},Eh:a=>{clearInterval(a)},ba:()=>Date.now(),fh:()=>{if(!sf())return-1;lf(Sf);var a=Hf[1];if(a.exitFullscreen)a.fullscreenElement&&a.exitFullscreen();else if(a.webkitExitFullscreen)a.webkitFullscreenElement&&a.webkitExitFullscreen();else return-1;return 0},Pa:()=>{lf(Tf);if(document.exitPointerLock)document.exitPointerLock();else return-1;return 0},Qh:Jf,y:()=>"number"==typeof devicePixelRatio&&
devicePixelRatio||1,p:(a,b,c)=>{a=If(a);if(!a)return-4;a=Rf(a);sb[b>>3]=a.width;sb[c>>3]=a.height;return 0},Ya:(a,b)=>{if(0>a||a>=uf.length)return-5;if(!uf[a])return-7;Uf(b,uf[a]);return 0},aa:Hd,Ah:()=>uf.length,ih:(a,b)=>{E[a>>2]=screen.width;E[b>>2]=screen.height},Ig:Vf,Hg:Wf,Md:(a,b)=>{P.beginQuery(a,Ie[b])},Yg:(a,b)=>{P.Ni.beginQueryEXT(a,Ie[b])},pd:function(a){P.beginTransformFeedback(a)},Gg:(a,b,c)=>{P.bindAttribLocation(T[a],b,c?x(w,c):"")},Fg:Xf,md:(a,b,c)=>{P.bindBufferBase(a,b,Be[c])},
nd:(a,b,c,d,e)=>{P.bindBufferRange(a,b,Be[c],d,e)},Eg:Yf,Dg:Zf,uc:(a,b)=>{P.bindSampler(a,Je[b])},Cg:$f,mc:(a,b)=>{P.bindTransformFeedback(a,Ke[b])},ud:ag,Qg:ag,Bg:function(a,b,c,d){P.blendColor(a,b,c,d)},Ag:function(a){P.blendEquation(a)},zg:bg,yg:cg,xg:dg,zd:function(a,b,c,d,e,f,g,h,n,p){P.blitFramebuffer(a,b,c,d,e,f,g,h,n,p)},wg:eg,vg:(a,b,c,d)=>{2<=O.version?c&&P.bufferSubData(a,b,w,d,c):P.bufferSubData(a,b,w.subarray(d,d+c))},ug:fg,tg:gg,Rc:function(a,b,c,d){P.clearBufferfi(a,b,c,d)},Sc:(a,b,
c)=>{P.clearBufferfv(a,b,H,c>>2)},Uc:(a,b,c)=>{P.clearBufferiv(a,b,E,c>>2)},Tc:(a,b,c)=>{P.clearBufferuiv(a,b,G,c>>2)},sg:hg,rg:ig,qg:jg,Dc:(a,b,c,d)=>P.clientWaitSync(Le[a],b,(c>>>0)+4294967296*d),pg:kg,og:lg,ng:mg,Rd:(a,b,c,d,e,f,g,h,n)=>{P.Qi?P.compressedTexImage3D(a,b,c,d,e,f,g,h,n):P.compressedTexImage3D(a,b,c,d,e,f,g,w,n,h)},mg:(a,b,c,d,e,f,g,h,n)=>{2<=O.version?P.Qi||!h?P.compressedTexSubImage2D(a,b,c,d,e,f,g,h,n):P.compressedTexSubImage2D(a,b,c,d,e,f,g,w,n,h):P.compressedTexSubImage2D(a,b,
c,d,e,f,g,n?w.subarray(n,n+h):null)},Qd:(a,b,c,d,e,f,g,h,n,p,r)=>{P.Qi?P.compressedTexSubImage3D(a,b,c,d,e,f,g,h,n,p,r):P.compressedTexSubImage3D(a,b,c,d,e,f,g,h,n,w,r,p)},Pc:function(a,b,c,d,e){P.copyBufferSubData(a,b,c,d,e)},lg:function(a,b,c,d,e,f,g,h){P.copyTexImage2D(a,b,c,d,e,f,g,h)},kg:function(a,b,c,d,e,f,g,h){P.copyTexSubImage2D(a,b,c,d,e,f,g,h)},Sd:function(a,b,c,d,e,f,g,h,n){P.copyTexSubImage3D(a,b,c,d,e,f,g,h,n)},jg:ng,ig:og,hg:function(a){P.cullFace(a)},gg:pg,fg:qg,eg:rg,Od:(a,b)=>{for(var c=
0;c<a;c++){var d=E[b+4*c>>2],e=Ie[d];e&&(P.deleteQuery(e),Ie[d]=null)}},_g:(a,b)=>{for(var c=0;c<a;c++){var d=E[b+4*c>>2],e=Ie[d];e&&(P.Ni.deleteQueryEXT(e),Ie[d]=null)}},dg:sg,wc:(a,b)=>{for(var c=0;c<a;c++){var d=E[b+4*c>>2],e=Je[d];e&&(P.deleteSampler(e),e.name=0,Je[d]=null)}},cg:tg,Ec:a=>{if(a){var b=Le[a];b?(P.deleteSync(b),b.name=0,Le[a]=null):V(1281)}},bg:ug,lc:(a,b)=>{for(var c=0;c<a;c++){var d=E[b+4*c>>2],e=Ke[d];e&&(P.deleteTransformFeedback(e),e.name=0,Ke[d]=null)}},td:vg,Pg:vg,ag:wg,$f:xg,
_f:yg,Zf:(a,b)=>{P.detachShader(T[a],Ge[b])},Yf:zg,Xf:Ag,Wf:Bg,Ic:Cg,Lg:Cg,Wb:Cg,Zd:Cg,Xb:Cg,Gd:Eg,Xd:Eg,Mg:Eg,Vf:Fg,Hc:Gg,Kg:Gg,Ub:Gg,Vb:Gg,Yd:Gg,Vd:(a,b,c,d,e,f)=>{Fg(a,d,e,f)},Uf:Hg,Tf:Ig,Ld:function(a){P.endQuery(a)},Xg:a=>{P.Ni.endQueryEXT(a)},od:function(){P.endTransformFeedback()},Gc:(a,b)=>(a=P.fenceSync(a,b))?(b=Re(Le),a.name=b,Le[b]=a,b):0,Sf:function(){P.finish()},Rf:Jg,vd:(a,b,c)=>{if(Lg(a)){var d=Ce[Kg(a)];d?d.sk&16?0>b||0>c||b+c>d.length?(V(1281),l("invalid range in glFlushMappedBufferRange")):
P.bufferSubData(a,d.offset,w.subarray(d.Vi+b,d.Vi+b+c)):(V(1282),l("buffer was not mapped with GL_MAP_FLUSH_EXPLICIT_BIT in glFlushMappedBufferRange")):(V(1282),l("buffer was never mapped in glFlushMappedBufferRange"))}else V(1280),l("GL_INVALID_ENUM in glFlushMappedBufferRange")},Qf:Mg,Pf:Ng,xd:(a,b,c,d,e)=>{P.framebufferTextureLayer(a,b,Fe[c],d,e)},Of:Og,Nf:Qg,Lf:Rg,Pd:(a,b)=>{Pg(a,b,"createQuery",Ie)},$g:(a,b)=>{for(var c=0;c<a;c++){var d=P.Ni.createQueryEXT();if(!d){for(V(1282);c<a;)E[b+4*c++>>
2]=0;break}var e=Re(Ie);d.name=e;Ie[e]=d;E[b+4*c>>2]=e}},Kf:Sg,xc:(a,b)=>{Pg(a,b,"createSampler",Je)},Jf:Tg,kc:(a,b)=>{Pg(a,b,"createTransformFeedback",Ke)},sd:Ug,Og:Ug,Mf:function(a){P.generateMipmap(a)},If:(a,b,c,d,e,f,g)=>{Vg("getActiveAttrib",a,b,c,d,e,f,g)},Hf:Wg,Kc:(a,b,c,d,e)=>{a=T[a];if(a=P.getActiveUniformBlockName(a,b))e&&0<c?(c=t(a,w,e,c),d&&(E[d>>2]=c)):d&&(E[d>>2]=0)},Lc:(a,b,c,d)=>{if(d)if(a=T[a],35393==c)E[d>>2]=P.getActiveUniformBlockName(a,b).length+1;else{if(a=P.getActiveUniformBlockParameter(a,
b,c),null!==a)if(35395==c)for(c=0;c<a.length;c++)E[d+4*c>>2]=a[c];else E[d>>2]=a}else V(1281)},Nc:(a,b,c,d,e)=>{if(e)if(0<b&&0==c)V(1281);else{a=T[a];for(var f=[],g=0;g<b;g++)f.push(E[c+4*g>>2]);if(a=P.getActiveUniforms(a,f,d))for(b=a.length,g=0;g<b;g++)E[e+4*g>>2]=a[g]}else V(1281)},Gf:(a,b,c,d)=>{a=P.getAttachedShaders(T[a]);var e=a.length;e>b&&(e=b);E[c>>2]=e;for(b=0;b<e;++b)E[d+4*b>>2]=Ge.indexOf(a[b])},Ff:Xg,Ef:(a,b)=>{Zg(a,b,4)},yc:(a,b,c)=>{c?Yg(c,P.getBufferParameter(a,b)):V(1281)},Df:(a,
b,c)=>{c?E[c>>2]=P.getBufferParameter(a,b):V(1281)},Hd:(a,b,c)=>{if(35005==b){b=0;if(a=Ce[Kg(a)])b=a.Vi;E[c>>2]=b}else V(1280),l("GL_INVALID_ENUM in glGetBufferPointerv")},Cf:$g,Bf:ah,bd:(a,b)=>P.getFragDataLocation(T[a],b?x(w,b):""),Af:(a,b,c,d)=>{a=P.getFramebufferAttachmentParameter(a,b,c);if(a instanceof WebGLRenderbuffer||a instanceof WebGLTexture)a=a.name|0;E[d>>2]=a},zc:(a,b,c)=>bh(a,b,c,1),Bc:(a,b)=>{Zg(a,b,1)},qd:(a,b,c)=>bh(a,b,c,0),zf:ch,$b:(a,b,c,d,e)=>{if(0>d)V(1281);else if(e){if(a=
P.getInternalformatParameter(a,b,c),null!==a)for(b=0;b<a.length&&b<d;++b)E[e+4*b>>2]=a[b]}else V(1281)},gc:()=>{V(1282)},xf:dh,yf:eh,Sg:fh,Ug:gh,Rg:fh,Jd:(a,b,c)=>{if(c){a=P.getQueryParameter(Ie[a],b);var d;"boolean"==typeof a?d=a?1:0:d=a;E[c>>2]=d}else V(1281)},Tg:gh,Kd:(a,b,c)=>{c?E[c>>2]=P.getQuery(a,b):V(1281)},Vg:(a,b,c)=>{c?E[c>>2]=P.Ni.getQueryEXT(a,b):V(1281)},wf:(a,b,c)=>{c?E[c>>2]=P.getRenderbufferParameter(a,b):V(1281)},oc:(a,b,c)=>{c?H[c>>2]=P.getSamplerParameter(Je[a],b):V(1281)},pc:(a,
b,c)=>{c?E[c>>2]=P.getSamplerParameter(Je[a],b):V(1281)},uf:hh,tf:(a,b,c,d)=>{a=P.getShaderPrecisionFormat(a,b);E[c>>2]=a.rangeMin;E[c+4>>2]=a.rangeMax;E[d>>2]=a.precision},sf:(a,b,c,d)=>{if(a=P.getShaderSource(Ge[a]))b=0<b&&d?t(a,w,d,b):0,c&&(E[c>>2]=b)},vf:ih,rf:jh,Qc:(a,b)=>{if(2>O.version)return V(1282),0;var c=Oe[a];if(c)return 0>b||b>=c.length?(V(1281),0):c[b];switch(a){case 7939:return c=P.getSupportedExtensions()||[],c=c.concat(c.map(function(d){return"GL_"+d})),c=c.map(function(d){return y(d)}),
c=Oe[a]=c,0>b||b>=c.length?(V(1281),0):c[b];default:return V(1280),0}},Ac:(a,b,c,d,e)=>{0>c?V(1281):e?(a=P.getSyncParameter(Le[a],b),null!==a&&(E[e>>2]=a,d&&(E[d>>2]=1))):V(1281)},qf:(a,b,c)=>{c?H[c>>2]=P.getTexParameter(a,b):V(1281)},pf:(a,b,c)=>{c?E[c>>2]=P.getTexParameter(a,b):V(1281)},kd:(a,b,c,d,e,f,g)=>{a=T[a];if(a=P.getTransformFeedbackVarying(a,b))g&&0<c?(c=t(a.name,w,g,c),d&&(E[d>>2]=c)):d&&(E[d>>2]=0),e&&(E[e>>2]=a.size),f&&(E[f>>2]=a.type)},Mc:(a,b)=>P.getUniformBlockIndex(T[a],b?x(w,b):
""),Oc:(a,b,c,d)=>{if(d)if(0<b&&(0==c||0==d))V(1281);else{a=T[a];for(var e=[],f=0;f<b;f++)e.push(td(E[c+4*f>>2]));if(a=P.getUniformIndices(a,e))for(b=a.length,f=0;f<b;f++)E[d+4*f>>2]=a[f]}else V(1281)},mf:mh,of:(a,b,c)=>{nh(a,b,c,2)},nf:(a,b,c)=>{nh(a,b,c,0)},cd:(a,b,c)=>nh(a,b,c,0),id:ph,hd:ph,jf:(a,b,c)=>{c?(O.Yi[a].enabled&&l("glGetVertexAttribPointer on client-side array: not supported, bad data returned"),E[c>>2]=P.getVertexAttribOffset(a,b)):V(1281)},lf:(a,b,c)=>{oh(a,b,c,2)},kf:(a,b,c)=>{oh(a,
b,c,5)},hf:function(a,b){P.hint(a,b)},dc:(a,b,c)=>{for(var d=Dg[b],e=0;e<b;e++)d[e]=E[c+4*e>>2];P.invalidateFramebuffer(a,d)},cc:(a,b,c,d,e,f,g)=>{for(var h=Dg[b],n=0;n<b;n++)h[n]=E[c+4*n>>2];P.invalidateSubFramebuffer(a,h,d,e,f,g)},gf:a=>(a=Be[a])?P.isBuffer(a):0,ff:function(a){return P.isEnabled(a)},ef:a=>(a=De[a])?P.isFramebuffer(a):0,df:a=>(a=T[a])?P.isProgram(a):0,Nd:a=>(a=Ie[a])?P.isQuery(a):0,Zg:a=>(a=Ie[a])?P.Ni.isQueryEXT(a):0,cf:a=>(a=Ee[a])?P.isRenderbuffer(a):0,vc:a=>(a=Je[a])?P.isSampler(a):
0,bf:a=>(a=Ge[a])?P.isShader(a):0,Fc:a=>P.isSync(Le[a]),af:a=>(a=Fe[a])?P.isTexture(a):0,jc:a=>P.isTransformFeedback(Ke[a]),rd:qh,Ng:qh,$e:function(a){P.lineWidth(a)},_e:rh,wd:(a,b,c,d)=>{if(0!=(d&33))return l("glMapBufferRange access does not support MAP_READ or MAP_UNSYNCHRONIZED"),0;if(0==(d&2))return l("glMapBufferRange access must include MAP_WRITE"),0;if(0==(d&12))return l("glMapBufferRange access must include INVALIDATE_BUFFER or INVALIDATE_RANGE"),0;if(!Lg(a))return V(1280),l("GL_INVALID_ENUM in glMapBufferRange"),
0;var e=m(c);a=Kg(a);if(!e)return 0;Ce[a]||(Ce[a]={});a=Ce[a];a.offset=b;a.length=c;a.Vi=e;a.sk=d;return e},ic:function(){P.pauseTransformFeedback()},Ye:sh,Xe:function(a,b){P.polygonOffset(a,b)},fc:()=>{V(1280)},ec:()=>{V(1280)},Wg:(a,b)=>{P.Ni.queryCounterEXT(Ie[a],b)},Wd:function(a){P.readBuffer(a)},We:vh,Ve:()=>{},Ue:wh,yd:function(a,b,c,d,e){P.renderbufferStorageMultisample(a,b,c,d,e)},hc:function(){P.resumeTransformFeedback()},Te:(a,b)=>{P.sampleCoverage(a,!!b)},rc:(a,b,c)=>{P.samplerParameterf(Je[a],
b,c)},qc:(a,b,c)=>{P.samplerParameterf(Je[a],b,H[c>>2])},tc:(a,b,c)=>{P.samplerParameteri(Je[a],b,c)},sc:(a,b,c)=>{P.samplerParameteri(Je[a],b,E[c>>2])},Se:xh,Re:()=>{V(1280)},Qe:yh,Pe:zh,Oe:function(a,b,c,d){P.stencilFuncSeparate(a,b,c,d)},Ne:Ah,Me:function(a,b){P.stencilMaskSeparate(a,b)},Le:Bh,Ke:function(a,b,c,d){P.stencilOpSeparate(a,b,c,d)},Je:Ch,Ud:(a,b,c,d,e,f,g,h,n,p)=>{if(P.Qi)P.texImage3D(a,b,c,d,e,f,g,h,n,p);else if(p){var r=th(n);P.texImage3D(a,b,c,d,e,f,g,h,n,r,p>>31-Math.clz32(r.BYTES_PER_ELEMENT))}else P.texImage3D(a,
b,c,d,e,f,g,h,n,null)},Ie:Dh,He:(a,b,c)=>{P.texParameterf(a,b,H[c>>2])},Ge:function(a,b,c){P.texParameteri(a,b,c)},Fe:(a,b,c)=>{P.texParameteri(a,b,E[c>>2])},bc:function(a,b,c,d,e){P.texStorage2D(a,b,c,d,e)},ac:function(a,b,c,d,e,f){P.texStorage3D(a,b,c,d,e,f)},Ee:Eh,Td:(a,b,c,d,e,f,g,h,n,p,r)=>{if(P.Qi)P.texSubImage3D(a,b,c,d,e,f,g,h,n,p,r);else if(r){var u=th(p);P.texSubImage3D(a,b,c,d,e,f,g,h,n,p,u,r>>31-Math.clz32(u.BYTES_PER_ELEMENT))}else P.texSubImage3D(a,b,c,d,e,f,g,h,n,p,null)},ld:(a,b,c,
d)=>{a=T[a];for(var e=[],f=0;f<b;f++)e.push(td(E[c+4*f>>2]));P.transformFeedbackVaryings(a,e,d)},De:Fh,Ce:Hh,Be:Ih,Ae:Kh,ad:(a,b)=>{P.uniform1ui(W(a),b)},Yc:(a,b,c)=>{b&&P.uniform1uiv(W(a),G,c>>2,b)},ze:(a,b,c)=>{P.uniform2f(W(a),b,c)},ye:Lh,xe:(a,b,c)=>{P.uniform2i(W(a),b,c)},we:Mh,$c:(a,b,c)=>{P.uniform2ui(W(a),b,c)},Xc:(a,b,c)=>{b&&P.uniform2uiv(W(a),G,c>>2,2*b)},ve:(a,b,c,d)=>{P.uniform3f(W(a),b,c,d)},ue:Nh,te:(a,b,c,d)=>{P.uniform3i(W(a),b,c,d)},se:Oh,_c:(a,b,c,d)=>{P.uniform3ui(W(a),b,c,d)},
Wc:(a,b,c)=>{b&&P.uniform3uiv(W(a),G,c>>2,3*b)},re:(a,b,c,d,e)=>{P.uniform4f(W(a),b,c,d,e)},qe:Ph,pe:(a,b,c,d,e)=>{P.uniform4i(W(a),b,c,d,e)},oe:Qh,Zc:(a,b,c,d,e)=>{P.uniform4ui(W(a),b,c,d,e)},Vc:(a,b,c)=>{b&&P.uniform4uiv(W(a),G,c>>2,4*b)},Jc:(a,b,c)=>{a=T[a];P.uniformBlockBinding(a,b,c)},ne:Rh,Fd:(a,b,c,d)=>{b&&P.uniformMatrix2x3fv(W(a),!!c,H,d>>2,6*b)},Dd:(a,b,c,d)=>{b&&P.uniformMatrix2x4fv(W(a),!!c,H,d>>2,8*b)},me:Sh,Ed:(a,b,c,d)=>{b&&P.uniformMatrix3x2fv(W(a),!!c,H,d>>2,6*b)},Bd:(a,b,c,d)=>{b&&
P.uniformMatrix3x4fv(W(a),!!c,H,d>>2,12*b)},le:Th,Cd:(a,b,c,d)=>{b&&P.uniformMatrix4x2fv(W(a),!!c,H,d>>2,8*b)},Ad:(a,b,c,d)=>{b&&P.uniformMatrix4x3fv(W(a),!!c,H,d>>2,12*b)},Id:a=>{if(!Lg(a))return V(1280),l("GL_INVALID_ENUM in glUnmapBuffer"),0;var b=Ce[Kg(a)];if(!b||!b.Vi)return V(1282),l("buffer was never mapped in glUnmapBuffer"),0;b.sk&16||(2<=O.version?P.bufferSubData(a,b.offset,w,b.Vi,b.length):P.bufferSubData(a,b.offset,w.subarray(b.Vi,b.Vi+b.length)));ca(b.Vi);b.Vi=0;return 1},ke:Uh,je:a=>
{P.validateProgram(T[a])},ie:function(a,b){P.vertexAttrib1f(a,b)},he:(a,b)=>{P.vertexAttrib1f(a,H[b>>2])},ge:function(a,b,c){P.vertexAttrib2f(a,b,c)},fe:(a,b)=>{P.vertexAttrib2f(a,H[b>>2],H[b+4>>2])},ee:function(a,b,c,d){P.vertexAttrib3f(a,b,c,d)},de:(a,b)=>{P.vertexAttrib3f(a,H[b>>2],H[b+4>>2],H[b+8>>2])},ce:function(a,b,c,d,e){P.vertexAttrib4f(a,b,c,d,e)},be:(a,b)=>{P.vertexAttrib4f(a,H[b>>2],H[b+4>>2],H[b+8>>2],H[b+12>>2])},nc:Vh,Jg:Vh,Yb:Vh,_d:Vh,Zb:Vh,gd:function(a,b,c,d,e){P.vertexAttribI4i(a,
b,c,d,e)},ed:(a,b)=>{P.vertexAttribI4i(a,E[b>>2],E[b+4>>2],E[b+8>>2],E[b+12>>2])},fd:function(a,b,c,d,e){P.vertexAttribI4ui(a,b,c,d,e)},dd:(a,b)=>{P.vertexAttribI4ui(a,G[b>>2],G[b+4>>2],G[b+8>>2],G[b+12>>2])},jd:(a,b,c,d,e)=>{var f=O.Yi[a];P.lj?(f.sj=!1,P.vertexAttribIPointer(a,b,c,d,e)):(f.size=b,f.type=c,f.ak=!1,f.Kj=d,f.uj=e,f.sj=!0,f.pk=function(g,h,n,p,r,u){this.vertexAttribIPointer(g,h,n,r,u)})},ae:Wh,$d:Xh,Cc:(a,b,c,d)=>{P.waitSync(Le[a],b,(c>>>0)+4294967296*d)},oa:()=>0,eh:()=>!bb,Rb:(a,b,
c)=>w.copyWithin(a,b,b+c),Dh:(a,b)=>{function c(d){M(a)(d,b)&&requestAnimationFrame(c)}return requestAnimationFrame(c)},gh:(a,b,c)=>Yh(a,{hk:E[c>>2],Qj:E[c+4>>2],cl:E[c+8>>2],Zk:b,Bj:E[c+12>>2],wk:E[c+16>>2]}),ka:(a,b)=>{a=If(a);return a?a.requestPointerLock?mf()?Tf(a):b?(kf(Tf,2,[a]),1):-2:-1:-4},Db:a=>{var b=w.length;a>>>=0;if(2147483648<a)return!1;for(var c=1;4>=c;c*=2){var d=b*(1+.2/c);d=Math.min(d,a+100663296);var e=Math;d=Math.max(a,d);a:{e=(e.min.call(e,2147483648,d+(65536-d%65536)%65536)-
nb.buffer.byteLength+65535)/65536;try{nb.grow(e);tb();var f=1;break a}catch(g){}f=void 0}if(f)return!0}return!1},Za:()=>(uf=navigator.getGamepads?navigator.getGamepads():navigator.webkitGetGamepads?navigator.webkitGetGamepads():null)?0:-1,Qa:(a,b,c)=>"undefined"==typeof onbeforeunload?-1:1!==c?-5:Zh(a,b),M:(a,b,c,d)=>$h(a,b,c,d,12,"blur"),t:Nf,la:(a,b,c)=>{a=If(a);if(!a)return-4;a.style.width=b+"px";a.style.height=c+"px";return 0},N:(a,b,c,d)=>$h(a,b,c,d,13,"focus"),na:(a,b,c,d)=>{if(!sf())return-1;
a=If(a);if(!a)return-4;ai(a,b,c,d,"webkitfullscreenchange");return ai(a,b,c,d,"fullscreenchange")},Xa:(a,b,c)=>navigator.getGamepads||navigator.webkitGetGamepads?bi(a,b,c,26,"gamepadconnected"):-1,Wa:(a,b,c)=>navigator.getGamepads||navigator.webkitGetGamepads?bi(a,b,c,27,"gamepaddisconnected"):-1,Ch:(a,b,c)=>setInterval(()=>{Qd(()=>M(a)(c))},b),U:(a,b,c,d)=>ci(a,b,c,d,2,"keydown"),ma:(a,b,c,d)=>ci(a,b,c,d,1,"keypress"),T:(a,b,c,d)=>ci(a,b,c,d,3,"keyup"),S:(a,b,c,d)=>ei(a,b,c,d,5,"mousedown"),Ua:(a,
b,c,d)=>ei(a,b,c,d,33,"mouseenter"),Ta:(a,b,c,d)=>ei(a,b,c,d,34,"mouseleave"),Q:(a,b,c,d)=>ei(a,b,c,d,8,"mousemove"),Fh:(a,b,c,d)=>ei(a,b,c,d,35,"mouseover"),R:(a,b,c,d)=>ei(a,b,c,d,6,"mouseup"),O:(a,b,c,d)=>{if(!document||!document.body||!(document.body.requestPointerLock||document.body.Pj||document.body.Hl||document.body.Fl))return-1;a=If(a);if(!a)return-4;fi(a,b,c,d,"mozpointerlockchange");fi(a,b,c,d,"webkitpointerlockchange");fi(a,b,c,d,"mspointerlockchange");return fi(a,b,c,d,"pointerlockchange")},
Sa:(a,b,c,d)=>gi(a,b,c,d),I:(a,b,c,d)=>hi(a,b,c,d,25,"touchcancel"),K:(a,b,c,d)=>hi(a,b,c,d,23,"touchend"),J:(a,b,c,d)=>hi(a,b,c,d,24,"touchmove"),L:(a,b,c,d)=>hi(a,b,c,d,22,"touchstart"),Ra:(a,b,c)=>Hf[1]?ii(a,b,c):-4,Kh:(a,b,c,d)=>{ji(a,b,c,d,31,"webglcontextlost");return 0},Ih:(a,b,c,d)=>{ji(a,b,c,d,32,"webglcontextrestored");return 0},P:(a,b,c,d)=>(a=If(a))?"undefined"!=typeof a.onwheel?ki(a,b,c,d):-1:-4,hh:a=>document.title=a?x(w,a):"",o:()=>{throw"Please compile your program with async support in order to use asynchronous operations like emscripten_sleep";
},dh:function(a,b,c,d,e){function f(Q){v?Q():Qd(Q)}var g=a+112,h=G[g+36>>2],n=G[g+40>>2],p=G[g+44>>2],r=G[g+48>>2],u=G[g+52>>2],v=!!(u&64),q=Q=>{f(()=>{h?M(h)(Q):b&&b(Q)})},z=Q=>{f(()=>{p?M(p)(Q):d&&d(Q)})},B=Q=>{f(()=>{n?M(n)(Q):c&&c(Q)})},J=Q=>{f(()=>{r?M(r)(Q):e&&e(Q)})},R=Q=>{oi(Q,q,B,z,J)},da=(Q,Ii)=>{pi(Q,Ii.response,ac=>{f(()=>{h?M(h)(ac):b&&b(ac)})},ac=>{f(()=>{h?M(h)(ac):b&&b(ac)})})},F=Q=>{oi(Q,da,B,z,J)},U=td(g+0),Y=!!(u&16),va=!!(u&4);u=!!(u&32);if("EM_IDB_STORE"===U)R=G[g+84>>2],pi(a,
w.slice(R,R+G[g+88>>2]),q,B);else if("EM_IDB_DELETE"===U)ri(a,q,B);else if(Y){if(u)return 0;oi(a,va?da:q,B,z,J)}else qi(a,q,u?B:va?F:R);return a},Ph:(a,b)=>{b>>=2;b={alpha:!!E[b],depth:!!E[b+1],stencil:!!E[b+2],antialias:!!E[b+3],premultipliedAlpha:!!E[b+4],preserveDrawingBuffer:!!E[b+5],powerPreference:si[E[b+6]],failIfMajorPerformanceCaveat:!!E[b+7],Cj:E[b+8],pl:E[b+9],Tj:E[b+10],bl:E[b+11],am:E[b+12],bm:E[b+13]};a=If(a);return!a||b.bl?0:ce(a,b)},Oh:(a,b)=>{a=de[a];b=b?x(w,b):"";b.startsWith("GL_")&&
(b=b.substr(3));"ANGLE_instanced_arrays"==b&&ve(P);"OES_vertex_array_object"==b&&we(P);"WEBGL_draw_buffers"==b&&xe(P);"WEBGL_draw_instanced_base_vertex_base_instance"==b&&ye(P);"WEBGL_multi_draw_instanced_base_vertex_base_instance"==b&&ze(P);"WEBGL_multi_draw"==b&&(P.ql=P.getExtension("WEBGL_multi_draw"));return!!a.Mi.getExtension(b)},Gh:(a,b)=>{if(!b)return-5;a=de[a];if(!a)return-3;var c=a.Mi;if(!c)return-3;c=c.getContextAttributes();E[b>>2]=c.alpha;E[b+4>>2]=c.depth;E[b+8>>2]=c.stencil;E[b+12>>
2]=c.antialias;E[b+16>>2]=c.premultipliedAlpha;E[b+20>>2]=c.preserveDrawingBuffer;E[b+24>>2]=c.powerPreference&&si.indexOf(c.powerPreference);E[b+28>>2]=c.failIfMajorPerformanceCaveat;E[b+32>>2]=a.version;E[b+36>>2]=0;E[b+40>>2]=a.attributes.Tj;return 0},Hh:()=>O?O.handle:0,Lh:a=>{a>>=2;for(var b=0;14>b;++b)E[a+b]=0;E[a]=E[a+1]=E[a+3]=E[a+4]=E[a+8]=E[a+10]=1},Nh:a=>ee(a)?0:-5,pa:a=>{var b=ti[a];if(!b)return-3;b.onopen=b.onerror=b.onclose=b.onmessage=null;delete ti[a];return 0},Bh:()=>"undefined"!=
typeof WebSocket,Ba:a=>{if("undefined"==typeof WebSocket)return-1;if(!a)return-5;var b=a>>2;a=td(E[b]);a=(b=E[b+1])?new WebSocket(a,(b?x(w,b):"").split(",")):new WebSocket(a);a.binaryType="arraybuffer";b=ti.length;ti[b]=a;return b},_a:(a,b,c)=>{a=ti[a];if(!a)return-3;a.send(w.subarray(b,b+c));return 0},Jh:(a,b)=>{a=ti[a];if(!a)return-3;b=b?x(w,b):"";a.send(b);return 0},qa:(a,b,c)=>{X||(X=m(1024));var d=ti[a];if(!d)return-3;d.onclose=function(e){G[X>>2]=a;G[X+4>>2]=e.wasClean;G[X+8>>2]=e.code;t(e.reason,
w,X+10,512);M(c)(0,X,b)};return 0},ta:(a,b,c)=>{X||(X=m(1024));var d=ti[a];if(!d)return-3;d.onerror=function(){G[X>>2]=a;M(c)(0,X,b)};return 0},ya:(a,b,c)=>{X||(X=m(1024));var d=ti[a];if(!d)return-3;d.onmessage=function(e){G[X>>2]=a;if("string"==typeof e.data){var f=y(e.data),g=aa(e.data)+1;G[X+12>>2]=1}else g=e.data.byteLength,f=m(g),D.set(new Uint8Array(e.data),f),G[X+12>>2]=0;G[X+4>>2]=f;G[X+8>>2]=g;M(c)(0,X,b);ca(f)};return 0},Aa:(a,b,c)=>{X||(X=m(1024));var d=ti[a];if(!d)return-3;d.onopen=function(){G[X>>
2]=a;M(c)(0,X,b)};return 0},Lb:(a,b)=>{var c=0;wi().forEach((d,e)=>{var f=b+c;e=G[a+4*e>>2]=f;for(f=0;f<d.length;++f)D[e++>>0]=d.charCodeAt(f);D[e>>0]=0;c+=d.length+1});return 0},Mb:(a,b)=>{var c=wi();G[a>>2]=c.length;var d=0;c.forEach(e=>d+=e.length+1);G[b>>2]=d;return 0},m:Ud,F:function(a){try{var b=Yc(a);hd(b);return 0}catch(c){if("undefined"==typeof sd||"ErrnoError"!==c.name)throw c;return c.Ci}},Ha:function(a,b,c,d){try{a:{var e=Yc(a);a=b;for(var f,g=b=0;g<c;g++){var h=G[a>>2],n=G[a+4>>2];a+=
8;var p=e,r=h,u=n,v=f,q=D;if(0>u||0>v)throw new N(28);if(null===p.fd)throw new N(8);if(1===(p.flags&2097155))throw new N(8);if(C(p.node.mode))throw new N(31);if(!p.Ai.read)throw new N(28);var z="undefined"!=typeof v;if(!z)v=p.position;else if(!p.seekable)throw new N(70);var B=p.Ai.read(p,q,r,u,v);z||(p.position+=B);var J=B;if(0>J){var R=-1;break a}b+=J;if(J<n)break;"undefined"!==typeof f&&(f+=J)}R=b}G[d>>2]=R;return 0}catch(da){if("undefined"==typeof sd||"ErrnoError"!==da.name)throw da;return da.Ci}},
Cb:function(a,b,c,d,e){b=c+2097152>>>0<4194305-!!b?(b>>>0)+4294967296*c:NaN;try{if(isNaN(b))return 61;var f=Yc(a);jd(f,b,d);K=[f.position>>>0,(I=f.position,1<=+Math.abs(I)?0<I?+Math.floor(I/4294967296)>>>0:~~+Math.ceil((I-+(~~I>>>0))/4294967296)>>>0:0)];E[e>>2]=K[0];E[e+4>>2]=K[1];f.gj&&0===b&&0===d&&(f.gj=null);return 0}catch(g){if("undefined"==typeof sd||"ErrnoError"!==g.name)throw g;return g.Ci}},Ga:function(a,b,c,d){try{a:{var e=Yc(a);a=b;for(var f,g=b=0;g<c;g++){var h=G[a>>2],n=G[a+4>>2];a+=
8;var p=kd(e,D,h,n,f);if(0>p){var r=-1;break a}b+=p;"undefined"!==typeof f&&(f+=p)}r=b}G[d>>2]=r;return 0}catch(u){if("undefined"==typeof sd||"ErrnoError"!==u.name)throw u;return u.Ci}},xh:function(){var a=("https:"==window.location.protocol?"wss:":"ws:")+"//"+window.location.host+window.location.pathname.replace(/[^/]+$/,"")+"gmdebug",b=a.length+1,c=m(b);t(a,w,c,b);return c},ga:Vf,ra:Wf,C:Xf,qb:Yf,z:Zf,b:$f,Ca:bg,Da:cg,D:dg,tb:eg,pb:fg,E:gg,ca:hg,Ja:ig,_b:jg,$:kg,mb:lg,X:mg,jb:ng,ob:og,vb:pg,ea:qg,
ua:rg,A:sg,w:tg,ia:ug,Ma:wg,Ea:xg,Ze:yg,l:zg,sb:Ag,rb:Bg,n:Hg,r:Ig,G:Jg,va:Mg,s:Ng,xb:Og,ub:Qg,Ka:Rg,xa:Sg,f:Tg,V:Wg,v:Xg,Na:$g,Oa:ah,ja:ch,hb:dh,W:eh,lb:hh,sa:ih,k:jh,c:mh,ib:rh,La:sh,fa:vh,wa:wh,x:xh,nb:yh,Z:zh,wb:Ah,_:Bh,g:Ch,e:Dh,da:Eh,Y:Fh,gb:Hh,B:Ih,db:Kh,fb:Lh,cb:Mh,eb:Nh,bb:Oh,q:Ph,ab:Qh,$a:Rh,Rh:Sh,za:Th,kb:Uh,h:Wh,H:Xh,ha:(a,b,c,d)=>{function e(q,z,B){for(q="number"==typeof q?q.toString():q||"";q.length<z;)q=B[0]+q;return q}function f(q,z){return e(q,z,"0")}function g(q,z){function B(R){return 0>
R?-1:0<R?1:0}var J;0===(J=B(q.getFullYear()-z.getFullYear()))&&0===(J=B(q.getMonth()-z.getMonth()))&&(J=B(q.getDate()-z.getDate()));return J}function h(q){switch(q.getDay()){case 0:return new Date(q.getFullYear()-1,11,29);case 1:return q;case 2:return new Date(q.getFullYear(),0,3);case 3:return new Date(q.getFullYear(),0,2);case 4:return new Date(q.getFullYear(),0,1);case 5:return new Date(q.getFullYear()-1,11,31);case 6:return new Date(q.getFullYear()-1,11,30)}}function n(q){var z=q.ij;for(q=new Date((new Date(q.jj+
1900,0,1)).getTime());0<z;){var B=q.getMonth(),J=(yd(q.getFullYear())?xi:yi)[B];if(z>J-q.getDate())z-=J-q.getDate()+1,q.setDate(1),11>B?q.setMonth(B+1):(q.setMonth(0),q.setFullYear(q.getFullYear()+1));else{q.setDate(q.getDate()+z);break}}B=new Date(q.getFullYear()+1,0,4);z=h(new Date(q.getFullYear(),0,4));B=h(B);return 0>=g(z,q)?0>=g(B,q)?q.getFullYear()+1:q.getFullYear():q.getFullYear()-1}var p=G[d+40>>2];d={yl:E[d>>2],xl:E[d+4>>2],Mj:E[d+8>>2],mk:E[d+12>>2],Nj:E[d+16>>2],jj:E[d+20>>2],Ti:E[d+24>>
2],ij:E[d+28>>2],cm:E[d+32>>2],wl:E[d+36>>2],zl:p?p?x(w,p):"":""};c=c?x(w,c):"";p={"%c":"%a %b %d %H:%M:%S %Y","%D":"%m/%d/%y","%F":"%Y-%m-%d","%h":"%b","%r":"%I:%M:%S %p","%R":"%H:%M","%T":"%H:%M:%S","%x":"%m/%d/%y","%X":"%H:%M:%S","%Ec":"%c","%EC":"%C","%Ex":"%m/%d/%y","%EX":"%H:%M:%S","%Ey":"%y","%EY":"%Y","%Od":"%d","%Oe":"%e","%OH":"%H","%OI":"%I","%Om":"%m","%OM":"%M","%OS":"%S","%Ou":"%u","%OU":"%U","%OV":"%V","%Ow":"%w","%OW":"%W","%Oy":"%y"};for(var r in p)c=c.replace(new RegExp(r,"g"),p[r]);
var u="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "),v="January February March April May June July August September October November December".split(" ");p={"%a":q=>u[q.Ti].substring(0,3),"%A":q=>u[q.Ti],"%b":q=>v[q.Nj].substring(0,3),"%B":q=>v[q.Nj],"%C":q=>f((q.jj+1900)/100|0,2),"%d":q=>f(q.mk,2),"%e":q=>e(q.mk,2," "),"%g":q=>n(q).toString().substring(2),"%G":q=>n(q),"%H":q=>f(q.Mj,2),"%I":q=>{q=q.Mj;0==q?q=12:12<q&&(q-=12);return f(q,2)},"%j":q=>{for(var z=0,B=0;B<=q.Nj-
1;z+=(yd(q.jj+1900)?xi:yi)[B++]);return f(q.mk+z,3)},"%m":q=>f(q.Nj+1,2),"%M":q=>f(q.xl,2),"%n":()=>"\n","%p":q=>0<=q.Mj&&12>q.Mj?"AM":"PM","%S":q=>f(q.yl,2),"%t":()=>"\t","%u":q=>q.Ti||7,"%U":q=>f(Math.floor((q.ij+7-q.Ti)/7),2),"%V":q=>{var z=Math.floor((q.ij+7-(q.Ti+6)%7)/7);2>=(q.Ti+371-q.ij-2)%7&&z++;if(z)53==z&&(B=(q.Ti+371-q.ij)%7,4==B||3==B&&yd(q.jj)||(z=1));else{z=52;var B=(q.Ti+7-q.ij-1)%7;(4==B||5==B&&yd(q.jj%400-1))&&z++}return f(z,2)},"%w":q=>q.Ti,"%W":q=>f(Math.floor((q.ij+7-(q.Ti+6)%
7)/7),2),"%y":q=>(q.jj+1900).toString().substring(2),"%Y":q=>q.jj+1900,"%z":q=>{q=q.wl;var z=0<=q;q=Math.abs(q)/60;return(z?"+":"-")+String("0000"+(q/60*100+q%60)).slice(-4)},"%Z":q=>q.zl,"%%":()=>"%"};c=c.replace(/%%/g,"\x00\x00");for(r in p)c.includes(r)&&(c=c.replace(new RegExp(r,"g"),p[r](d)));c=c.replace(/\0\0/g,"%");r=mc(c,!1);if(r.length>b)return 0;D.set(r,a);return r.length-1}},Z=function(){function a(c){Z=c.exports;nb=Z.Sh;tb();$b=Z.Vh;vb.unshift(Z.Th);Fb("wasm-instantiate");return Z}var b=
{a:Ei};Eb("wasm-instantiate");if(k.instantiateWasm)try{return k.instantiateWasm(b,a)}catch(c){return l(`Module.instantiateWasm callback failed with error: ${c}`),!1}Nb(b,function(c){a(c.instance)});return{}}(),ba=k._memcpy=(a,b,c)=>(ba=k._memcpy=Z.Uh)(a,b,c),m=a=>(m=Z.Wh)(a),ca=a=>(ca=Z.Xh)(a),Ci=()=>(Ci=Z.Yh)();k._wallpaper_update_config=a=>(k._wallpaper_update_config=Z.Zh)(a);k._wallpaper_reset_config=()=>(k._wallpaper_reset_config=Z._h)();
k._wallpaper_update_subscription_data=a=>(k._wallpaper_update_subscription_data=Z.$h)(a);k._video_playback_started=()=>(k._video_playback_started=Z.ai)();k._wasm_share_success_callback=()=>(k._wasm_share_success_callback=Z.bi)();k._wasm_share_error_callback=a=>(k._wasm_share_error_callback=Z.ci)(a);k._video_playback_ended=()=>(k._video_playback_ended=Z.di)();k._post_video_upload_callback=a=>(k._post_video_upload_callback=Z.ei)(a);k._GXC_FSSyncCompleted=()=>(k._GXC_FSSyncCompleted=Z.fi)();
k._on_post_message_callback=(a,b)=>(k._on_post_message_callback=Z.gi)(a,b);k._on_orientation_update_callback=(a,b,c)=>(k._on_orientation_update_callback=Z.hi)(a,b,c);k._on_request_permission_callback=(a,b)=>(k._on_request_permission_callback=Z.ii)(a,b);k._YYSum=(a,b)=>(k._YYSum=Z.ji)(a,b);var Fi=k._main=(a,b)=>(Fi=k._main=Z.ki)(a,b);k._FSSyncCompleted=()=>(k._FSSyncCompleted=Z.li)();var Gb=()=>(Gb=Z.mi)(),Di=a=>(Di=Z.ni)(a),bf=()=>(bf=Z.oi)(),cf=a=>(cf=Z.pi)(a),Kf=a=>(Kf=Z.qi)(a);
k.dynCall_viij=(a,b,c,d,e)=>(k.dynCall_viij=Z.ri)(a,b,c,d,e);k.dynCall_vij=(a,b,c,d)=>(k.dynCall_vij=Z.si)(a,b,c,d);k.dynCall_iiiiiij=(a,b,c,d,e,f,g,h)=>(k.dynCall_iiiiiij=Z.ti)(a,b,c,d,e,f,g,h);k.dynCall_iiji=(a,b,c,d,e)=>(k.dynCall_iiji=Z.ui)(a,b,c,d,e);k.dynCall_jiji=(a,b,c,d,e)=>(k.dynCall_jiji=Z.vi)(a,b,c,d,e);k.dynCall_ji=(a,b)=>(k.dynCall_ji=Z.wi)(a,b);k.___start_em_js=1551160;k.___stop_em_js=1551487;k.addRunDependency=Eb;k.removeRunDependency=Fb;k.FS_createPath=nd;k.FS_createLazyFile=rd;
k.FS_createDevice=pd;k.dynCall=Vb;k.cwrap=(a,b,c,d)=>{var e=!c||c.every(f=>"number"===f||"boolean"===f);return"string"!==b&&e&&!d?k["_"+a]:function(){return Pb(a,b,c,arguments)}};k.getValue=Sb;k.FS_createPreloadedFile=Ec;k.FS_createDataFile=Dc;k.FS_unlink=Wa;var Gi;Db=function Hi(){Gi||Ji();Gi||(Db=Hi)};function Ki(a=[]){var b=Fi;a.unshift(Za);var c=a.length,d=Kf(4*(c+1)),e=d;a.forEach(g=>{G[e>>2]=Lf(g);e+=4});G[e>>2]=0;try{var f=b(c,d);Ud(f,!0)}catch(g){Sd(g)}}
function Ji(){var a=Ya;function b(){if(!Gi&&(Gi=!0,k.calledRun=!0,!ob)){zb=!0;k.noFSInit||md||(md=!0,ld(),k.stdin=k.stdin,k.stdout=k.stdout,k.stderr=k.stderr,k.stdin?pd("/dev","stdin",k.stdin):dd("/dev/tty","/dev/stdin"),k.stdout?pd("/dev","stdout",null,k.stdout):dd("/dev/tty","/dev/stdout"),k.stderr?pd("/dev","stderr",null,k.stderr):dd("/dev/tty1","/dev/stderr"),fd("/dev/stdin",0),fd("/dev/stdout",1),fd("/dev/stderr",1));Lc=!1;Yb(vb);Yb(wb);if(k.onRuntimeInitialized)k.onRuntimeInitialized();Li&&
Ki(a);if(k.postRun)for("function"==typeof k.postRun&&(k.postRun=[k.postRun]);k.postRun.length;){var c=k.postRun.shift();yb.unshift(c)}Yb(yb)}}if(!(0<Bb)){if(k.preRun)for("function"==typeof k.preRun&&(k.preRun=[k.preRun]);k.preRun.length;)Ab();Yb(ub);0<Bb||(k.setStatus?(k.setStatus("Running..."),setTimeout(function(){setTimeout(function(){k.setStatus("")},1);b()},1)):b())}}if(k.preInit)for("function"==typeof k.preInit&&(k.preInit=[k.preInit]);0<k.preInit.length;)k.preInit.pop()();var Li=!0;
k.noInitialRun&&(Li=!1);Ji();"undefined"!=typeof window&&(wallpaper_update_config=k.cwrap("wallpaper_update_config",null,["string"]),wallpaper_reset_config=k.cwrap("wallpaper_reset_config",null,["string"]),wallpaper_update_subscription_data=k.cwrap("wallpaper_update_subscription_data",null,["string"]));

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
var __FB_BUILD = "c8b5d7a0";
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

// Trailer recorder: captures the game canvas + game audio with MediaRecorder and downloads a .webm.
// Audio is tapped by wrapping AudioNode.connect so anything routed to the speakers is also routed to a recorder stream.
var __trec = { rec: null, chunks: [], dests: [], started: false };

(function () {
    try {
        var origConnect = AudioNode.prototype.connect;
        AudioNode.prototype.connect = function (dest) {
            var r = origConnect.apply(this, arguments);
            try {
                if (dest && typeof AudioDestinationNode !== "undefined" && dest instanceof AudioDestinationNode) {
                    var ctx = dest.context;
                    if (!ctx.__trecDest) {
                        ctx.__trecDest = ctx.createMediaStreamDestination();
                        __trec.dests.push(ctx.__trecDest);
                    }
                    if (!this.__trecTapped) {
                        origConnect.call(this, ctx.__trecDest);
                        this.__trecTapped = true;
                    }
                }
            } catch (e) {}
            return r;
        };
    } catch (e) {}
})();

function trailer_rec_start() {
    try {
        if (__trec.rec) return 0;
        var canvas = document.getElementById("canvas") || document.querySelector("canvas");
        if (!canvas || !canvas.captureStream) return 0;
        var tracks = canvas.captureStream(30).getVideoTracks();
        var hasAudio = false;
        for (var i = 0; i < __trec.dests.length; i++) {
            var at = __trec.dests[i].stream.getAudioTracks();
            for (var j = 0; j < at.length; j++) { tracks.push(at[j]); hasAudio = true; }
        }
        var stream = new MediaStream(tracks);
        var mime = "video/webm;codecs=vp9,opus";
        if (!MediaRecorder.isTypeSupported(mime)) mime = "video/webm;codecs=vp8,opus";
        if (!MediaRecorder.isTypeSupported(mime)) mime = "video/webm";
        __trec.chunks = [];
        __trec.rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8000000 });
        __trec.rec.ondataavailable = function (e) { if (e.data && e.data.size) __trec.chunks.push(e.data); };
        __trec.rec.onstop = function () {
            var blob = new Blob(__trec.chunks, { type: "video/webm" });
            var a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = "frickbears3_trailer.webm";
            document.body.appendChild(a);
            a.click();
            setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
            __trec.rec = null;
        };
        __trec.rec.onerror = function (e) { console.log("trailer rec error", e); };
        __trec.rec.addEventListener("stop", function () { console.log("trailer rec stopped, chunks=" + __trec.chunks.length); });
        __trec.rec.start(500);
        return hasAudio ? 2 : 1; // 2 = video+audio, 1 = video only
    } catch (e) { return 0; }
}

function trailer_rec_stop() {
    try { if (__trec.rec && __trec.rec.state !== "inactive") { __trec.rec.stop(); return 1; } } catch (e) {}
    return 0;
}

// Download everything recorded so far (works while recording and after it ended), without stopping the recorder.
function trailer_rec_save() {
    try {
        if (!__trec.chunks.length) return 0;
        var blob = new Blob(__trec.chunks, { type: "video/webm" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "frickbears3_trailer_export.webm";
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
        return 1;
    } catch (e) { return 0; }
}


