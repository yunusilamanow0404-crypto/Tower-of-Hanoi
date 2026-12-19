# Tower of Hanoi: The 20-Minute Challenge

Open `index.html` (multi-file) or `Play.html` (single-file copy). Source of truth: `index.html`, `style.css`, `js/`.
After editing, run `node build.js` to regenerate `Play.html`.

Tests: `node tests/core.test.js` (logic) and `python3 tests/browser_test.py` (UI, needs Playwright; also refreshes screenshots).
Keys: 1, 2, 3 select pegs A, B, C.

Files: `js/core.js` (logic, unchanged and unit-tested), `js/fx.js` (sound, particles, state-space graph, drag and drop, call stack, results graph), `js/ui.js` (rendering and game flow).
Interactions: click or drag disks, click a ringed node in the State space panel to move, sound toggle in the header.
