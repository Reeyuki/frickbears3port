# Frickbears 3 web port

Browser port of *Frickbears 3* (with the *4 Layers Down* update). Play it at <https://reeyuki.github.io/frickbears3port/> or <https://cdn.jsdelivr.net/gh/Reeyuki/frickbears3port@main/index.svg> <https://fastly.jsdelivr.net/gh/Reeyuki/frickbears3port@main/index.svg>
Bug reports: <https://github.com/Reeyuki/frickbears3port/issues>.

## Automatic bug reporter

If the game crashes, it sends the developer the error, the room and night you were on, and your browser and country, so it can be fixed. No personal data, saves or files are sent.

On the crash screen you can **Copy error**, **Report on GitHub** with the text filled in, or **Reload game**. If the automatic send fails, please post the error in an issue.

## Mobile and touch support

The game now has on-screen touch controls for phones, tablets and iPads.

- **Automatic:** they turn on by themselves on touch devices (phones, Android tablets, iPadOS). Desktop browsers keep them off.
- **Toggle:** tap the small "Touch controls: on/off" pill at the bottom, next to "Change version", to switch them. The choice is remembered.
- **Buttons:** a W/A/S/D pad on the left (mask, doors, monitor in the office; walking in freeroam). On the right: OK/Space, TURN/Shift, Light/Z and Fan/X. Pause is top-right. The "..." button opens the camera hotkeys 1 to 8 and Q/E/R.
- **Right click (flags in Fredsweeper):** tap the mouse button (top right) once to latch right-click mode, then tap the game; tap it again to leave the mode. Holding it still works as hold-to-right-click.
- **HIDE/SHOW:** in the "..." strip, hides the D-pad and action buttons so they do not cover the game.
- **Screen taps** still work as mouse clicks (monitor, cameras, minigames, menus). In freeroam, drag on the screen to look around.
- The buttons use the default key bindings; if you remap keys on a touch device the buttons will not follow.
- Best in landscape. On iPhone, add the page to the Home Screen for a fullscreen view.

## Fixed

Bugs players hit, with the issue number where there is one.

### Crashes and freezes
- **Page error on load** `window.__fbCtx.push is not a function` (#17): the crash reporter overwrote the page's audio-context list.
- **Extras > Bosses crash**: the guard-select screen assumed a Custom Night menu existed.
- **Custom Night menu crash after a challenge**: a challenge reset the AI-level array to 200 entries instead of 201.
- **Endless game-over crash** (`illegal array use`): the death counter is a number in Endless and Custom, and an array in numbered nights.
- **Jumpscare counter crash** (`trying to index a variable which is not an array`) on a new run.
- **Night clear / results / credits crash** (`trying to index a variable which is not an array`) after finishing a night on a new run.
- **Mods menu crash** (`Variable Index [87] out of range [87]`) when a skin mod has an animatronic ID of 87 or higher.
- **Endless upgrade shop crash** (`unable to convert string "Endless" to int64`): a night-number comparison ran on the text `"Endless"`.
- **Mods menu crash** (`buffer_read ... requested -1`) with mods or offices installed: web mod files are now read through the mod file layer, so their names show.
- **WebGL `depthRange` crash on 4 GB Chromebooks:** a failed WebGL context is retried with simpler settings and falls back to WebGL 1.
- **iPhone / low-memory crashes at load:** on iOS and devices with 4 GB or less, the music and voice files download one at a time instead of all at once.
- **Maze minigame crash** from a malformed skin `dialogue.txt` and **Extras crash** from a malformed mod info file: both now fail safely. On web, mod errors no longer raise a blocking alert.
- **`ATOldSort` crash** in wall drawing (#reports 2026-12-05).
- **Foxy** no longer re-runs at your door every 1.5 s after the off-camera anti-cheese triggers (#38).
- **Corrupt or mixed downloads (wasm `memory access out of bounds`, "load wad file"):** the loader now fetches `manifest.json` from the server on every start and checks the size and SHA-256 of each 20 MB part of `game.unx`, `music.dat` and `voicelines_ingame.dat`. Bad parts are downloaded again; if they stay wrong the loader stops with a clear message instead of starting a broken game. Outdated local copies of `index.html` no longer carry wrong sizes.
- **Asset hosting:** the game files load from six jsDelivr mirrors (`cdn`, `fastly`, `gcore`, `testingcf`, `quantil`, `originfastly`) and `raw.githubusercontent.com`, all pinned to one commit (`ASSET_REF` in `index.html`). A host that fails is skipped and the next one is used; GitHub Pages is the last fallback. `.github/workflows/pages.yml` deploys only small files to Pages.
- **Version select did nothing on iOS** (#56): when the browser blocks session storage (private tabs, embedded frames) the choice is now kept in the URL (`?build=`).
- **Custom Night bosses** (#58, #51, #52): Salvage, the Nightmare group, Psycho Foe Fredbear and Phony Boss now start their boss route when their AI is above 0.
- **Install mods without file access** (#57): the mod picker has a "Paste link or code" button. Paste a direct link to the mod `.zip` or the zip as base64 text.
- **Michael-route freeze**: an unbounded loop in the moving and falling platforms.
- **Archie crash and freeze** when the unlock pool was empty or had one entry.
- **Lag and crash while sorting wall layers**, plus a click ray-cast problem.
- **Trailer** crashed the web build, so it is disabled there (#8).
- **Shader loops** (RFX colour-depth and palette-swap) failed on WebGL.
- **Door growl**, phone-guy subtitle and web-quit problems.
- **Pointer-lock errors** in the maze minigame no longer produce crash reports.

### Crash reporting (#18)
- The automatic bug reporter above. The older crash issues (#9 to #14) had no error text; the reporter now covers that.

### Performance
- **Ultra Potato Mode** is more aggressive: wall surfaces are redrawn every 8th frame (one at a time) and textures use nearest filtering. Crash-report stats are sampled less often.

### Content
- *4 Layers Down* update is in (asked for in #3, #4, #5, #7).

## Known problems
- **Night clock runs slow below 60 fps** (#15): it is frame-based, as in the original. A time-based clock ran about twice as fast as the phone call, so it was reverted.
- **Ignited Freddy ignores the flashlight**; some Toy Chica cupcake and Molten Freddy sound cues are off (#8, #2).
- **Lag on 4 GB Chromebooks**: the web build runs around 30 to 50 fps on a decent PC.

## Version chooser

Opening the page shows three options:

- **Latest (stable)**: the normal VM build with the 4 Layers Down update (recommended).
- **Latest (faster)**: an experimental YYC build of the same game. It is meant to run faster but is less stable, and it may crash or fail to load. It lives in `/yyc/` and reuses the main build's music, voice lines, textures and mods.
- **Classic**: the game as it was before the 4 Layers Down update, served from a pinned CDN commit (`/legacy/`).

The choice is remembered for the tab; use "Change version" (bottom left) to pick again. `?build=vm` or `?build=yyc` skips the chooser.
