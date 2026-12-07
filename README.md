# Super Serious App

A tiny, offline-first, installable web app. First feature: soundboard. No frameworks, build step, accounts, server or external assets.

## Run or deploy

Serve the root directory over HTTP(S), e.g. `python -m http.server 8000`, then open `http://localhost:8000`. For GitHub Pages, put these files at the root of the chosen repository, then enable Pages from the desired branch and `/ (root)`. All app paths are relative, including the PWA manifest and service worker, so project sites are supported. Use the browser's install/add-to-home-screen option. Run `npm test` for dependency-free tests. Increment the cache version in `sw.js` and update its asset list for every release; close all open app tabs to allow the new service worker to activate.

## Use

Add a tile with +, select audio or record, optionally choose a photo and/or name. Tap to layer independent sounds; hold or use Edit to change tiles. Reorganise mode supports direct pointer drag-and-drop on touch and desktop with animated insertion and automatic scrolling. Tap a tile without dragging to edit it; keyboard arrow keys can also reorder focused tiles. Timer mode applies a delay to each subsequent tap; turning it off leaves queued sounds intact. Stop all cancels queued sounds and every active or scheduled playback stage. Repeat and Speed are mutually exclusive playback modes for subsequent taps; toggle either off for normal playback. Repeat loops until stopped, and Speed plays the entire selected clip at 1×, 1.5×, 2× and 0.65× relative to the tile's configured speed, then stops. Existing voices keep their chosen mode. Speed stages are scheduled on the audio clock; each tap remains independent. Settings contain grid size, volume, themes, haptics and backup import/export. Backups contain all sounds/photos and replace the board only after confirmation. Audio and photos are kept locally in IndexedDB; browser storage may be evicted or cleared, so export backups. Browser audio format, haptics and recording support vary. Background timers are best effort. New soundboards use the supplied five-sound backup in `src/features/soundboard/default-board.json`. Existing empty or legacy synthesised boards migrate once; legacy synthesised tiles are replaced, while custom sounds and existing meme tiles retain their data and settings. Deleting defaults afterwards does not automatically restore them. Settings → Add default sounds restores missing defaults without duplicating existing IDs. Swipe horizontally or tap the page dots to navigate. The second page is an orange Reels-style UI prototype; the soundboard always opens first. Mounted pages remain alive during navigation, so scheduled sounds and current playback can continue while viewing another page.

## Architecture and extension contract

- `src/main.js`: app shell and ordered feature registration; only the shell knows registered features.
- `src/core/pager.js`: horizontal scroll-snap navigation, active page/focus state, independent page lifecycle and error/retry UI. Visited pages remain mounted to preserve their own state. Hidden pages are inert.
- `src/core/feature-loader.js`: lazy module and stylesheet loading; a failing feature does not prevent others from loading. Use a default export implementing the feature contract (the original soundboard uses a small registration adapter).
- `src/core/registry.js`: feature registration contract. Each feature has a unique ID, label and async `mount(root, services)` that returns a disposal function. Use a feature-specific DOM root, close dialogs, remove listeners, cancel timers and release resources on unmount. No feature imports another feature.
- `src/features/soundboard/`: feature controller, data validation and reordering (`model.js`), audio and independent voice/timer lifecycle (`audio.js`), private versioned IndexedDB (`store.js`), editor/recording (`editor.js`), versioned backup format (`backup.js`), scoped styles (`style.css`). State writes are serialized and committed before UI updates. The shell supplies theme access rather than exposing its own internals.
- To add a new feature, create a separate directory, register it in `main.js`, scope its styles and storage, and add its static assets to the service worker list. Navigation appears automatically for multiple features. Keep CSS scoped to the feature, use separate storage and avoid registering global handlers without cleanup. Features may request theme changes through the shell, but must not depend on neighbouring features. Register new apps after the soundboard to preserve the initial page. Do not put feature-specific state or audio in the shell. Add tests before modifying an existing contract.

## Verification

Node tests cover input normalization, immutable reordering, trim boundaries, registry duplicate protection, separate overlapping sources, pending decode cancellation, timer independence/cancellation, and per-sound stop. The audio engine tests use a fake Web Audio context. Browser end-to-end testing was blocked by the execution environment's navigation policy. On actual mobile hardware, verify first-tap audio, imported formats, recording permissions, rapid tapping, photo rendering, long press, reload persistence, offline installation, backups, and timer behavior. Multiple simultaneously open app tabs are not designed for concurrent editing.


## Bundled defaults

The default board is the original user-supplied export, including audio bytes, tile order and playback settings. The Netherite clip retains its saved end boundary. The bundled backup is cached offline and loaded through the ordinary backup parser. There is no special meme installer or remote audio dependency.

The five original recordings are loudness-matched to approximately -18 LUFS using playback-only gains in `loudness.js`. The exact audio content is identified by SHA-256, independent of tile ID, so existing boards and backups benefit automatically; unrelated custom audio remains unchanged. Individual volume and master volume multiply the calibrated gain. Original files, trim and speed are not changed. Multiple simultaneous sounds may still sum above the output peak limit.

Playback automatically skips near-silent leading and trailing samples of every recording (including newly imported audio and existing defaults), using the selected manual trim window and a conservative amplitude threshold. A small edge buffer is retained, internal pauses and original encoded files are preserved, and completely silent audio is left alone. Decoded-buffer trim results are cached; repeat and speed modes use the same effective bounds.

The shared app themes use neutral greys and red accents (dark, light and midnight variants). The original stock tile colours map to the new palette without overwriting custom colours or modifying the bundled audio export. Tap the header wordmark to shake it apart into individual flying letters; it fades back after two seconds. The animation lives in the shell and does not interrupt feature playback. Reduced-motion users get a simple disappearance/reappearance instead.

## Reels prototype

`src/features/reels/` is an independent, lazy-loaded page. It has an orange shell theme, a vertical snap feed and local demo interactions for likes, comments, following and saving. The video surface is a static placeholder; there is no video playback, Instagram integration, network sharing, account system or persistent social data. Sample content and interaction state are independent of the soundboard. The existing pager restores each feature's own theme on selection. The shared header and page dots remain available for switching apps.

The Reels preview has five fictional posts with offline SVG stills and fictional comments. Full screen moves the existing feed into a modal and requests browser fullscreen when supported, preserving the current post and interactions. Share exits immersive mode; Escape/system fullscreen exit also restores the normal page. The immersive layout uses a conventional dark social-feed treatment rather than the orange outer shell. No actual account or video connection is present.

The offline Reels feed now includes fourteen fictional looping SVG scenes, original authored comment threads and deterministic illustrated avatars for creators and commenters. Offscreen scenes pause when possible and reduced-motion preferences are respected. Double-tap the media to like it and display a large heart; repost toggles local state and the count. No content is sent to Instagram or any other service. Share still exits immersive mode.
