# Super Serious App

A tiny, offline-first, installable web app. First feature: soundboard. No frameworks, build step, accounts, server or external assets.

## Run or deploy

Serve the root directory over HTTP(S), e.g. `python -m http.server 8000`, then open `http://localhost:8000`. For GitHub Pages, put these files at the root of the chosen repository, then enable Pages from the desired branch and `/ (root)`. All app paths are relative, including the PWA manifest and service worker, so project sites are supported. Use the browser's install/add-to-home-screen option. Run `npm test` for dependency-free tests. Increment the cache version in `sw.js` and update its asset list for every release; close all open app tabs to allow the new service worker to activate.

## Use

Add a tile with +, select audio or record, optionally choose a photo and/or name. Tap to layer independent sounds; hold or use Edit to change tiles. Edit mode supports arrow-based reordering on mobile and desktop drag-and-drop. Timer mode applies a delay to each subsequent tap; turning it off leaves queued sounds intact. Stop all cancels queued and playing sounds. Settings contain grid size, volume, themes, haptics and backup import/export. Backups contain all sounds/photos and replace the board only after confirmation. Audio and photos are kept locally in IndexedDB; browser storage may be evicted or cleared, so export backups. Browser audio format, haptics and recording support vary. Background timers are best effort. New soundboards include six original synthesised WAV sounds (Pop, Boing, Chime, Bonk, Laser, Drumroll). Existing saved boards with custom sounds are preserved; an older empty board is seeded once on upgrade. Deleting starters afterwards does not automatically restore them. Settings → Add default sounds restores missing starters without duplicating or replacing custom sounds. Swipe horizontally or tap the page dots to navigate. The next page is a placeholder; the soundboard always opens first. Mounted pages remain alive during navigation, so scheduled sounds and current playback can continue while viewing another page.

## Architecture and extension contract

- `src/main.js`: app shell and ordered feature registration; only the shell knows registered features.
- `src/core/pager.js`: horizontal scroll-snap navigation, active page/focus state, independent page lifecycle and error/retry UI. Visited pages remain mounted to preserve their own state. Hidden pages are inert.
- `src/core/feature-loader.js`: lazy module and stylesheet loading; a failing feature does not prevent others from loading. Use a default export implementing the feature contract (the original soundboard uses a small registration adapter).
- `src/core/registry.js`: feature registration contract. Each feature has a unique ID, label and async `mount(root, services)` that returns a disposal function. Use a feature-specific DOM root, close dialogs, remove listeners, cancel timers and release resources on unmount. No feature imports another feature.
- `src/features/soundboard/`: feature controller, data validation and reordering (`model.js`), audio and independent voice/timer lifecycle (`audio.js`), private versioned IndexedDB (`store.js`), editor/recording (`editor.js`), versioned backup format (`backup.js`), scoped styles (`style.css`). State writes are serialized and committed before UI updates. The shell supplies theme access rather than exposing its own internals.
- To add a new feature, create a separate directory, register it in `main.js`, scope its styles and storage, and add its static assets to the service worker list. Navigation appears automatically for multiple features. Keep CSS scoped to the feature, use separate storage and avoid registering global handlers without cleanup. Features may request theme changes through the shell, but must not depend on neighbouring features. Register new apps after the soundboard to preserve the initial page. Do not put feature-specific state or audio in the shell. Add tests before modifying an existing contract.

## Verification

Node tests cover input normalization, immutable reordering, trim boundaries, registry duplicate protection, separate overlapping sources, pending decode cancellation, timer independence/cancellation, and per-sound stop. The audio engine tests use a fake Web Audio context. Browser end-to-end testing was blocked by the execution environment's navigation policy. On actual mobile hardware, verify first-tap audio, imported formats, recording permissions, rapid tapping, photo rendering, long press, reload persistence, offline installation, backups, and timer behavior. Multiple simultaneously open app tabs are not designed for concurrent editing.

## Meme pack

Settings → Install meme pack guides users through the five exact source recordings. Select the original downloaded files (direct browser import is offered when a verified media URL is available and the server permits cross-origin downloads). The public repository does not contain those recordings. All five are validated before replacing the six synthesised defaults or existing meme-pack tiles. Custom sounds and settings stay intact. The Netherite clip uses a non-destructive end boundary two seconds before the decoded duration; all other clips play in full at original speed. Original file bytes stay in IndexedDB and backups. No remote connection is needed after successful import.
