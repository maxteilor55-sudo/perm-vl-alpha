# Perm VL Alpha

Browser railway simulator: Perm II — Yekaterinburg.

## GitHub Pages

Publish the repository root with GitHub Pages. `index.html` is the game entry point.

## Updating

Replace `index.html` with the new build and change `build` in `version.json` to a new value (for example `alpha-0.2`). Commit both files. The public URL stays the same.

## Current public build

Perm VL Alpha `alpha-0.2`, based on internal build `0.12.14`.

The same GitHub Pages URL serves the Telegram Mini App. Saves stay in the existing browser storage key. New Game explicitly asks before replacing an existing shift.

## Menu smoke test

Serve this directory over HTTP (e.g. `python3 -m http.server 8413`). With Playwright and its Chromium installed, run `node tests/menu-smoke.cjs`. Set `PERM_URL` to check a different URL. The test mocks the Telegram SDK and uses a separate storage context.
