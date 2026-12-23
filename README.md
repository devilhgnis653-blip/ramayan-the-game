# Ramayan: The Journey of Dharma

First-person procedural 3D Ramayan-inspired adventure with 15 authored missions. Read [README.txt](README.txt) for the original mission-by-mission story, objectives and controls.

## Run locally

- Open `index.html` from a local static web server (recommended), or run `python -m http.server 8080` from this directory and visit `http://localhost:8080/`.
- No runtime CDN or account backend. The Three.js r128 engine and Hindi font are bundled in `vendor/` with original licenses. Named and Atithi guest progress are stored on the device as before.
- `npm test` checks source layout, script syntax and lifecycle timer/save contracts. `npm run build` emits the static web game under `dist/` with no npm dependencies. No CI runner needed. To run the optional actual-browser regression, prepare Playwright and Chromium locally, then `PLAYWRIGHT_MODULE=playwright CHROMIUM_PATH=/path/to/chromium node tests/browser-smoke.cjs` after a build. It blocks external network and leaves saves untouched outside a disposable context.

## Source layout

- `index.html`: authored menus, HUD, controls and overlays.
- `src/styles/game.css`: extracted original stylesheet.
- `src/core/collisions.js`: ordered spatial collider broad phase, dynamic collider tracking and mutation revision.
- `src/core/terrain.js`: exact terrain tile extraction and frustum bounds; original heights, normals and materials retained.
- `src/core/world.js`: shared procedural terrain, scenery, renderer, input/audio and timer helpers.
- `src/missions/mission-01.js` through `mission-15.js`: ordered authored world and mission state/logic.
- `src/core/lifecycle.js`: mission selection, continue, reset, menu and input release.
- `src/ui/profiles.js`: local profile/progress and menu.
- `src/core/loop.js`: frame scheduling, player update and active mission tick.
- `vendor/`: versioned runtime assets, source links, hash and licenses.

The scripts intentionally remain classic scripts sharing the original globals in authored dependency order. Keep existing order until cross-mission dependencies are made explicit. This reduces the monolithic HTML without dropping authored world sections. True lazy world allocation, terrain residency and native device performance are separate pending work.

[Audit and progress tracker](docs/MISSION_MOBILE_AUDIT.md) describes completed checks and remaining mission-specific work. Not a Play-ready Android release.

The optional `tests/browser-collision-parity.cjs` checks the exact authored world fixture plus cloned dynamic collider operations. Use the same local Playwright/Chromium setup as the browser smoke.

The optional `tests/browser-terrain-parity.cjs /path/to/pre-tiling-dist` compares the original and current static exports at ten matched camera poses. Use `tests/browser-play-mission-01.cjs` for the genuine local touch route; it has a 600-second default time budget (override with `MISSION_PLAY_MAX_MS`), uses a disposable profile, and never writes player/objective/progress state directly. These local browser diagnostics are not CI jobs or Android performance tests.
