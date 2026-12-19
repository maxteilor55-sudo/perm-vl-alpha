# Beta 2.0.3: occupied-track protection and local depots

Reported in Beta 2.0.2: a 32-tanker train leaving Екатеринбург-Пассажирский for Пермь II at 19 km/h under automatic control appeared to run through a standing train while the exit indicator showed green. The screenshot alone cannot identify the other consist's internal ID. The regression fixture reproduces the reported position, train length, speed, direction and physical occupied-track conditions; it does not claim to reconstruct the user's original traffic seed.

## Corrections

- An exit mast describes the rail beyond it. The on-board repeater now also detects the actual occupied rail *before* that mast, by comparing the full opposing consist along its route rather than only the other locomotive's position. Automatic braking considers the remaining gap, grade, direction, and air-brake response. Manual controls remain manual.
- AI approaching a shared track alongside the player's tail must wait until the entire conflicting stretch clears. A fixed-step contact guard treats the actually drawn vehicle bodies as occupied, including ED4M car centers, and will not let automatic driving pass through a genuine contact; a manual impact remains a failure.
- An AI train already beyond the middle of a turnout may finish clearing its own tail only toward physically unoccupied track. The player remains held behind it. This does not authorize an incoming train to enter occupied points.
- Yard stock is revalidated after its proposed track, class or length changes, preventing expansion into a turnout after admission.
- A completed order opens the depot at the actual station. A stopped passenger train can terminate its current job at a large intermediate station only after doors close and the player confirms; there is no payment or completed job in that case. The new train leaves from that station. When an already admitted freight train settles, an unrelated train in the far yard no longer prevents settlement, but missing authorization or physically overlapping stock still does.

## Reproduction

Serve this checkout over HTTP, set PERM_URL and PERM_CHROMIUM_MODULE, and run tests against the isolated browser save.

- `node tests/westbound-obstruction-fixture.cjs index.html`: same rail, adjacent rail, manual controls, both route orientations. From a 90 m detected gap, the westbound petroleum train stopped about 27 m clear in the checked scenario.
- `node tests/contact-fence-fixture.cjs index.html`: fixed-tick manual and automatic contact protection, independent road, train reverse, and AI restraint at the tail.
- `node tests/already-leading-exit-fixture.cjs index.html`: clearing a previously crossed turnout and rejecting an occupied road or a new entry.
- `STRICT=1 node tests/station-birth-fixture.cjs` and `node tests/station-spawn-berth-smoke.cjs`.
- `node tests/ai-tail-clearance-smoke.cjs`, `node tests/route-signals-smoke.cjs`.
- `node tests/westbound-freight-smoke.cjs`: 32 tank wagons; the first two km use 1/120 s, the rest uses accelerated numerical simulation, with automatic driving and actual reception/settlement. Set PERM_EAST=1 to go the other direction.
- `node tests/kungur-local-depot-smoke.cjs` and repeat with `--terminal`; then `node tests/freight-terminal-berth-smoke.cjs`.
- `node tests/passenger-yekaterinburg-smoke.cjs`: full 68-stop timetable with traffic.

These are game scenarios, not a railway operating procedure. Mobile Chromium tests do not establish native Android Telegram FPS or guarantee every possible generated traffic arrangement.
