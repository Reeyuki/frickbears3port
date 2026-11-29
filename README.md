# Frickbears 3 web port

Browser port of *Frickbears 3* (with the *4 Layers Down* update). Play it at <https://reeyuki.github.io/frickbears3port/>.
Bug reports: <https://github.com/Reeyuki/frickbears3port/issues>.

## Automatic bug reporter

When the game crashes, it sends the developer a report so the bug can be fixed without you having to explain it.

**What you see:** a crash screen with the error text and three buttons: **Copy error**, **Report on GitHub** (opens an issue with the text filled in) and **Reload game**. If you open a GitHub issue, add what you were doing.

**What is sent:**
- The error message and where it happened (event and object, or the JS stack).
- Game state: room, night, 4 Layers Down on or off, shuffle on or off, fps, time in the session, and the non-zero AI levels.
- The build id (so we know which version you were on).
- Browser and OS string, page address, screen size, memory in GB and CPU core count.
- Your country, which the relay looks up from your connection.

**What is not sent:** your name, save data, files, or anything you typed. The relay uses your IP address only to rate-limit reports and does not store it or forward it to Discord.

**Which errors are reported:**
- Game script errors (shows the crash screen).
- Engine crashes in the web runtime (`ENGINE CRASH (wasm)`, shows the crash screen).
- Other uncaught page errors, sent silently with no crash screen. Harmless browser noise such as pointer-lock and `ResizeObserver` messages is ignored.

**Limits:** the same error is sent once per session, and one browser sends at most 60 reports per hour. The relay accepts at most 60 per 10 minutes per IP address.

**Where reports go:** a small Cloudflare Worker forwards each report to a private Discord channel and keeps a copy for 30 days. The Discord link is stored only as a secret in the Worker, never in the game or this repo. A report that cannot be sent is not retried; copy the error from the crash screen and post it in an issue instead.

The last crash is also saved in your browser (`fb_last_crash`), so you can copy it after a reload.

## Fixed

Bugs players hit, with the issue number where there is one.

### Crashes and freezes
- **Page error on load** `window.__fbCtx.push is not a function` (#17): the crash reporter overwrote the page's audio-context list.
- **Extras > Bosses crash**: the guard-select screen assumed a Custom Night menu existed.
- **Custom Night menu crash after a challenge**: a challenge reset the AI-level array to 200 entries instead of 201.
- **Endless game-over crash** (`illegal array use`): the death counter is a number in Endless and Custom, and an array in numbered nights.
- **Jumpscare counter crash** (`trying to index a variable which is not an array`) on a new run.
- **Endless upgrade shop crash** (`unable to convert string "Endless" to int64`): a night-number comparison ran on the text `"Endless"`.
- **Mods menu crash** (`buffer_read ... requested -1`) with mods or offices installed: web mod files are now read through the mod file layer, so their names show.
- **Michael-route freeze**: an unbounded loop in the moving and falling platforms.
- **Archie crash and freeze** when the unlock pool was empty or had one entry.
- **Lag and crash while sorting wall layers**, plus a click ray-cast problem.
- **Trailer** crashed the web build, so it is disabled there (#8).
- **Shader loops** (RFX colour-depth and palette-swap) failed on WebGL.
- **Door growl**, phone-guy subtitle and web-quit problems.
- **Pointer-lock errors** in the maze minigame no longer produce crash reports.

### Crash reporting (#18)
- The automatic bug reporter above. The older crash issues (#9 to #14) had no error text; the reporter now covers that.

### Content
- *4 Layers Down* update is in (asked for in #3, #4, #5, #7).
- Twisted Wolf's disc has six possible positions, as the game's tip says (#19).

## Known problems
- **Night clock runs slow below 60 fps** (#15): it is frame-based, as in the original. A time-based clock ran about twice as fast as the phone call, so it was reverted.
- **Anti-aliasing blurs textures** (#6).
- **Ignited Freddy ignores the flashlight**; some Toy Chica cupcake and Molten Freddy sound cues are off (#8, #2).
- **Mod upload** can fall back to default sprites; Chromebooks cannot extract zips (#1).
- **Rare engine error** `RuntimeError: table index is out of bounds`: it appears in the same second as another error and is not reproduced yet.
- **Lag on 4 GB Chromebooks**: the web build runs around 30 to 50 fps on a decent PC.
