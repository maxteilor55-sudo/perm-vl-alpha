# Night shift · 20 December 2026

This checkpoint is for the PERM–VL Telegram Mini App. Beta 3.0.3 is the baseline. A candidate is not a verified production deployment.

## Candidate 3.0.4

- The dispatcher panel now has a movement board: actual arrivals/departures for the current simulated shift, with station and event filters. It reads event rings, logs nothing to a save and has no influence on route authority. It is not a timetable. UI tested with a parked train at Yekaterinburg Passenger and audio muted.
- New Game offers all eight locomotives before entering the depot, including 2ТЭ10В and 2ТЭ116. ED4M remains a contract, not a locomotive entry.
- Existing freight trains draw a regional mixture of commodities without increasing spawn counts; every cargo type can still be found in every area. Cargo and service classification agree. Freight remains in loading state during actual handling time, then departs under existing signal protection.

## Verification coverage (read the counts literally)

- Contract matrix: 913,920 requested quotes across 1,904 directed origin–destination combinations. All 28 stations and 41 change points as origins, all eight locomotives, ten freight commodities plus the two passenger modes, and all five requested lengths. This is not a count of complete rides.
- Station world: 54 directional station starts and 82 directional restarts at minor stops. The night Kungur → Mulyanka scenario (VL10, 16 wagons of cement, winter 23:00) with real arrivals and departures at a standstill completed through actual freight receipt in mobile Chromium.
- The recorded browser checks do not certify native Telegram Android performance or all full trajectories.

## Pending high-priority investigation

An infrequent long-haul halt on the westbound approach to Kukushtan was seen in one Beta 3.0.3 browser run of a Granite with 32 tank cars; another run of the same headline scenario completed as far as Perm II. Capture the precise seed and occupancy state and reproduce before attributing cause or claiming a fix. Keep hard red-signal/occupancy invariants. A separate morning report should distinguish published, tested but unreleased, and unresolved.

A second recorded baseline stall was on the same broad westbound job near Mulyanka (seed 282229748, 30.668990858 km), with obstacle No. 4237 and a green ordinary block. Do not clear the obstacle signal merely because the ordinary mast is green: verify physical sweep, path clearance and holder progress.

Diagnostic fixture: `node tests/night-mulyanka-merge-fixture.cjs`. It isolates a real saved-simulation state: no overlap at rest, physical body sweep intersects the player's nose after +0.025 to +4 m of AI travel, 1 m more player clearance makes the observed sweep safe. The player cab keeps red and manual handles are unmodified. An early-tail-distance experiment was intentionally **not merged**: it did not pass the full severe-seed replay. To continue, use `tests/night-full-rides-smoke.cjs` (mobile Chromium; `PERM_CASES=0` for the whole westbound route) and the standard smoke suite. This checkpoint does not label the stall fixed.

## Split release and next pass

The independently checked UI changes (movement board and two diesel starts) were moved to production 3.0.4, commit `8d2be18538e68d04b982572ce53a45410018b5cc`. It does not contain any of the freight traffic experiments and does not change train motion or signal authority.

The night branch carries those shared changes plus regional freight under the next version number, 3.0.5. Do not fast-forward production from this branch directly after the split; create a commit based on live main that includes only the validated new changes. Exact current test evidence:

- Combined candidate: the movement board did not invent entries, showed actual ED4M arrivals/departures at a parked train with sound off, and filters worked. Freight types/loading unit test and the all-station contract matrix passed. All level-crossing platform checks passed.
- Browser candidate complete rides: 16 cement, VL10, Kungur → Mulyanka (71.4 km); ED4M with 4 cars, Yekaterinburg → Perm II (380.3 km). Both reached settlement without crash, persistent halt or script error.
- The repeatable heavy westbound side-road merge stall remains on the diagnostics list; no tail-buffer or red-signal bypass was shipped.
- A separate 2TE10V freight arrival at Kungur, recorded in `tests/night-kungur-freight-reception-fixture.json`, stopped 0.166 km short because a train **entirely behind** incorrectly revoked autopilot's already-authorized forward approach. In the 3.0.5 candidate, the forward reception check now uses the swept corridor of the full player consist to the stopping marker, only after entry has been authorized. Existing checks still hold an unentered train, a reversal and a real obstruction ahead. The snapshot went from power 0 / brake 100 to power 3 / brake 0 and reached unloading eligibility after 272 ticks. Full 2TE10V + 8 steel cars Perm II → Kungur (103.1 km, same seed 282229748), and VL10 + 16 cement Kungur → Mulyanka (71.4 km, seed 633411006) both settled in mobile Chromium without contact, stalls, or script errors.

## 3.0.6 · nearby real trains

The new «ДЦ → Составы рядом» page plots an on-demand snapshot of the player and actual nearby AI trains (9 km each way), with the next signal/reason and selectable train details. Markers show direction, not actual track number; the diagram does not represent signal authority or make predictions. No simulation loop, draw-call budget, signal clearance or collision behavior was changed. A last recorded physical hold is exposed as a diagnostic only when it matches the current signal's obstruction. The persistent westbound tail-contact case is separately reproducible on 3.0.5/3.0.6 and **is not repaired by the map**.

Companion real-driving coverage on 3.0.5: 12/12 complete short orders (7.9–16.6 km), all eight locomotive entries, all ten freight cargoes, both directions, actual dispatch, actual payment, and zero contacts, stalls or JS errors in mobile Chromium at the production 1/120 tick. The ED4M ordered stops were 1436 km and Bakharevka; the 16-car Sinara express had all doors available at settlement. Harness: `tests/night-short-all-stock-smoke.cjs`. This remains distinct from contractual matrix coverage, full-corridor tests, and native Telegram/Android performance.

## 3.0.7 · Mulyanka red-exit regression

The failing replay revealed a physical station exit signal that became red while the freight autopilot was still braking. The train crossed it at residual speed and later got caught by the collision guard beside AI train 4237. This release adds a forward red-exit fence only for freight autopilot on the assigned station route. It does not change manual commands, clearance assignment, AI rights or collision protection. It prevents this approach error; an already wedged synthetic snapshot is not silently moved or cleared.

- Native 1/120 s fixture: at 26 km/h, the baseline freight autopilot overshot a red exit by 3.007 m; patched stops 4 m short while red remains asserted, resumes once the signal permits movement (yellow in this fixture), and leaves original green and manual behavior unchanged.
- Identical heavy browser replay, seed 282229748, 2ЭС10 + 32 tankers, Yekaterinburg Passenger → Perm II (380.3 km): the prior red overrun and later Mulyanka stall no longer occur. The exit is crossed on green; the game reaches settlement and increments completed jobs. No collisions, persistent stall or JS errors. The full browser harness uses mixed acceleration/time step for throughput, and the precise near-signal regression uses production 1/120 s. This does not claim that every possible dispatcher queue is fixed.

## 3.0.8 · express exit protection

A second native-step replay showed that the same gap in station-exit protection still affected a 16-car express. With the previous release, at 26 km/h it reached 2.986 m past the red exit from the captured approach; after the narrow extension, it stops 4 m short while red remains asserted, then continues on a permissive indication. The guard now covers passenger express as well as freight, without changing manual operation or ED4M's existing guard. Both complete routes (Perm II ↔ Yekaterinburg Passenger) ran through the actual menu using 16 cars, boarded at every scheduled stop with all 16 doors available, settled once and produced no script error or persistent stall. These browser journeys mix time steps for throughput. The route-wide fixed-step exit test covers 54 applicable station/direction pairs, each under red-auto, red-manual and green-auto.

Separate whole-line native-step checks on the live 3.0.7 baseline: an eastbound Sinara with 16 passenger cars completed 380.3 km with 705,849 genuine 1/120 s ticks, all five expected boarding events (16 doors each), one settlement and +97,342 in-game rubles. The heavy westbound 32-tanker case, when run at 1/120 for the **entire** line rather than in mixed-step replay, completed 302.928 km and then stalled at Ergach km 77.372: red due to turnout occupancy by №6751. This is a separate case from the diagnosed Mulyanka red overrun and remains open.

Small stops also gain a visual behavior: waiting riders follow a physically passing train on their adjacent road and keep looking while the tail passes. Walking riders turn less, and boarding retains priority. This does not invent an arrival or change dispatch. Mobile-browser checks cover all 41 halts, both sides and orientations (164 cases, 820 assertions/phases), plus five natural train passes at 1436 km, SNT Vita and VIZ. The existing ambient person cap (12) and vertex count were unchanged; this is not a measured native frame-rate claim.

## 3.0.9 · stale ED4M stop at Ergach

The all-native-step heavy freight replay identified a separate queue: a non-terminal ED4M's physical tail was already about 975 m of scene distance beyond its reserved exit, but a stale dwell token still asked for permission behind the train. Other real trains ahead of the player blocked the points in a queue. Retire only the expired old token after the whole train is beyond the usual 75 m clearance, the known departure station and next stop agree, and the next stop has not been passed. Release only this train's matching optional slot, never a foreign slot, interlock or signal. The normal next signal and collision protection still apply; no repositioning, scheduled-stop arrival, or phantom departure is emitted.

The captured-game replay at 1/120 takes 17,828 ticks: the ED4M genuinely moves, the queue dissolves, and the waiting tanker train crosses only after yellow (170 m traversed in the fixture; no contact). Twelve counterexamples plus the mirrored direction and unrelated slot are checked by `tests/night-ergach-stale-slot-recovery.cjs`. The unmodified captured-state diagnosis is kept separately in `tests/night-ergach-native-stall.cjs`.

Full native-step follow-up: Sinara + 16 cars on Beta 3.0.8 also finished Perm II → Yekaterinburg Passenger (380.3 km, 697,277 production-size ticks, five timetable stops × 16 doors, one settlement, +115,507 game rubles, no contact, stall, or JS error). Heavy Granite + 32 tankers with the stale-state fix on the independent test branch completed the exact 380.3 km counterfactual, from same seed 282229748 and same entry steps as the failed baseline, in 676,822 ticks and with actual settlement (+15,772 in-game rubles); both Ergach and Mulyanka passed. Diagnostic checks are separate from physical Android testing.

Final integrated 3.0.9 reproduced that full success independently: 691,968 ticks at 1/120, 380.3 km, a single settlement (+9,436 game rubles), no sustained red wait, contact, or JS error. Short fixed-step commuter and express checks also passed on 3.0.9. The 54 station/direction starts and 82 small-platform/direction resume probes all kept nearby autonomous movement and no collision, with all 23,760 standard contract configurations accepted as expected.

## 04:15 YEKT pass — Beta 3.0.10: your express on the movement board

- Reproduced on the released 3.0.9: actually opening the doors at Kungur on a 16-car express created boarding but no player arrival on «ДЦ → Табло движения». The new mobile smoke fails the old build at this exact assertion.
- 3.0.10 records official and optional express arrivals only when passengers can use the platform (doors opened); departures require real forward movement after door closure. A standing/reversing train never reports a departure. The current-run board keeps one event per arrival/departure and station for the player express. No tick work, extra train spawns, signal changes or new audio trigger on courtesy stops.
- Mobile Chromium/Playwright: 16 cars in both directions (Kungur and Pervouralsk), and 8 cars at optional halt 1436 km. Verified the actual arrival/departure filters, clock, correct player's service number and directions, muted operation, no phantom departures, no duplicates or JS errors. Separate express exit matrix passed 162/162; living-network matrix passed 23,760 quotes and 136 station/platform directions.
- Scope: not complete route traversals on this patch; no native Android FPS measurement. Journal history continues to be current-run only.

## 05:15 YEKT pass — Beta 3.0.11: continue the shift with its movement log

- Reproduced on 3.0.10: after actual boarding at optional halt 1436 km, saving and continuing dropped the express's pending departure even though the passenger visit was restored. The previous movement board was also in-memory only.
- Keep the player's last 24 passenger movement records with that shift; validate loaded rows (route, time, event type and duplicates). Restore an in-progress departure at the actual visited optional or scheduled stop. Entries for other trains still describe what happened after the latest load; past passenger announcements are not replayed.
- New mobile regression opens and closes real doors, reloads at 1436 km, uses the «Продолжить» button and checks the «ДЦ» table with filters, rejects reverse movement, checks the one actual departure across a second reload, and confirms that a new shift starts with a clean journal. Living-network matrix: 23,760 quotes and 136 station/platform directions.

## 06:15 YEKT pass — Beta 3.0.12: a winter front, not a weather switch

- In the released 3.0.11, mobile replay across 39 front boundaries per season found instant changes of up to 2,360 renderer-distance units and 0.86 cloud coverage. The world could also choose another front at midnight; an explicitly saved «Ясно» was turned back to auto on startup.
- Auto weather now follows the saved elapsed simulation clock and blends fog distance, sky, clouds and rain sound over 28 simulation seconds. Rain and snow particle density build and fade within the previous mesh budget. The season rules and manual modes are preserved; saved clear mode now stays clear. This is presentation only, not a change to brakes, adhesion, train routing or signals.
- Mobile Chromium/WebGL proof: VL10, 16 wagons of cement, Kungur to Mulyanka scenario at 23:00; 156 front boundaries, no winter rain or snow in other seasons. At an actual rendered snow front the three samples were ~1.5%, 50%, ~98.5%; geometry stayed under the previous low-quality bound and the stationary train stayed in place. Compared the same front across midnight and reload; checked manual clear using the settings UI across reload. Browser test is not a native Telegram Android performance measurement. Living-network matrix: 23,760 quotes and 136 station/platform directions.

## 07:15 YEKT pass — Beta 3.0.13: road traffic lights at crossings

- Reproduced on 3.0.12: the mobile WebGL road meshes behind a closed night crossing had no directional lamps. Moving cars and the waiting queue were hard to distinguish.
- Moving road cars and trucks now have white front lamps and red tail lamps at night or in low visibility; the rear lamps brighten when cars actually brake or stop. The geometry is at most 24 extra vertices per visible vehicle, uses the existing mesh and emissive colors, with no new point lights or draw call. Road movement, gate timing and rail signals are unchanged.
- Mobile WebGL: all 19 crossings, both rail directions, both road directions, two vehicle silhouettes (152 checks); verified daytime brake lamps, directional night lamps, geometry budget, and actual crossing mesh. The live road queue stopped under a closed gate and released only after the rear of a 32-car Granite consist cleared, in both directions. The original 7,201 platform-overlap comparisons and 38 gate cases remain clear.

## 08:15 YEKT pass — Beta 3.0.14: independent arrival road

On 3.0.13 the 32-tanker Granite ran all 380.3 km (691,968 fixed increments of 1/120), but 16-car Sinara runs produced long waits at Lek and later at km 333.363, depending on start timing. The exact latter snapshot is included. The player signal was red because a real stationary consist occupied the next block. Ahead by Pervouralsk, an opposing tail held the whole west throat in the legacy reservation table, although the arriving train used the independent south road. That second train now approaches slowly only while the opposing owner is stationary, both track families are disjoint, and the actual swept road is free of the player and other trains. The original owner remains, line reds still bind, no train is moved by the fix, and the player's signal clears only after the actual blocking train moves.

The isolated 333.363 km replay holds the player indefinitely on the old build in the replay window; on the candidate the signal changed after 5,705 fixed steps and the player passed it permissively after 8,080 steps, without contact. Nine negative cases verified moving owner, same direction, wrong road/station, player ownership and physical third-party conflict; a separate negative probe forces the line signal to remain red and verifies zero authority. This is not a claim that the distinct Lek snapshot (not captured) had the same cause.

Final mobile Chromium runs on 3.0.14 at the normal 1/120 tick: two full eastbound 16-car Sinara runs (world seeds 282229748 and 635036826), 380.3 km each with five stops × 16 doors, in 691,627 and 708,009 steps; both paid out without a stall, contact or JavaScript error. The westbound 32-tanker Granite also completed all 380.3 km in 667,549 steps with payout and no stall/contact/error. Existing Ergach fixture, 162 exit-signal cases, and 23,760 quotes across the 136 start/resume directions passed. Not native Android FPS testing.

## 09:15 YEKT pass — Beta 3.0.15: reciprocal departure at Boytsy

On 3.0.14, 2ТЭ116 with 32 coal wagons and world seed 635036826 stopped after 64.816 km before Boytsy. An eastbound freight and a westbound commuter each held the opposite turnout with their tails. On the captured state, the old radio/interlock path correctly kept the player red but nothing cleared. Extend the independent-road check only to a departing non-commuter which still physically holds the opposite throat and faces an opposite stationary commuter actually ready and waiting for its own slot. Original block signals, slots and physical swept clearance still apply. The snapshot changes from no movement to permissive indication after 7,332 ticks; player passes after 9,402 without contact. Negative checks cover other trains, the player's whole swept geometry, an unauthorized or not-yet-due commuter, wrong lane/family and no opposite ownership. This is a separate fix from the approach at Pervouralsk; the original snapshot is kept intact.

Final mobile Chromium 3.0.15: the same 2ТЭ116 with 32 coal wagons and seed 635036826 finished all 380.3 km westbound (764,618 ticks at 1/120, +72,448 game RUB, no stall/contact/errors); the eastbound 16-car Sinara also finished the entire route (687,020 ticks, five stops × 16 doors, +100,001, no stall/contact/errors). Both the Boytsy and Pervouralsk snapshots and the Ergach replay still pass; 162 freight red-exit cases passed.

Separate 3.0.14 coverage in the same 09:15 pass: 12/12 complete short services with all eight locomotives and all ten freight cargo types, plus local/express. Full ED4M on 68 stops in each direction (1,254,985 / 1,049,340 ticks, 8 / 4 cars); reverse Granite express 16 cars (654,697 ticks, all four stops). Each paid out and logged no collision, stall or JavaScript error. Rechecked 913,920 contract quotes for 1,904 origin/destination pairs, not 913,920 rides. Games were exercised in mobile Chromium, not native Telegram Android.
