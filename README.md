# Perm VL · Beta 1

Browser railway simulator: Perm II — Yekaterinburg. The production GitHub Pages site is also the entry point of the «Альфа Пермь» Telegram Mini App.

## Beta 1

- Passenger timetable, next stop in the cockpit, intermediate boarding and alighting. Autodrive serves scheduled intermediate stops; the player can skip individual stops. Route and door progress survive reloads.
- Short duty briefing with an approximate elevation profile, crossings, intermediate stations and a ready-to-review freight contract.
- Route saves from previous versions stay in the same browser storage key. New Game explicitly asks before replacing an existing shift.
- A local-only diagnostic snapshot is available under Settings. It neither shares nor exports the save.
- In-cab radio uses publisher streams, with no autoplay or streaming proxy. Dispatch and station announcements take priority. See [broadcaster sources](radio-sources.md).
- Unchanged signals reuse render geometry. Signal state changes still draw immediately.

Multiplayer is not part of this release.

## Testing locally

Serve the repository root over HTTP, e.g. `python3 -m http.server 8463`, and set `PERM_URL=http://127.0.0.1:8463/`. With Playwright and its Chromium installed, run:

```sh
node tests/beta-brief-smoke.cjs
node tests/beta-polish-smoke.cjs
node tests/cab-radio-smoke.cjs
node tests/passenger-schedule-smoke.cjs
node tests/abort-trip-smoke.cjs
node tests/freight-reception-smoke.cjs
node tests/contact-smoke.cjs index.html
```

The mobile tests use separate browser sessions, not the live Telegram save. The terrain is an approximation using map-derived route data and elevations; it is not an operating railway map.

## Beta 1.1.1

- Cab radio controls stay above the Telegram driving panel and are reachable on short screens.

## Beta 1.1

- Continuous electric and diesel traction sounds, plus separate brake-shoe squeal at low speeds under strong braking.
- More two-way dispatch dialogue and station announcements. Nearby AI trains sound the horn and report at actual station approach/departure events.
- Distinct, map-informed station yard shapes. Decorative service spurs are not dispatchable.
