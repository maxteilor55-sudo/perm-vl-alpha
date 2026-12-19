# Beta 3.0.0: station activity independent of the player

- A new shift or a stopped Continue can stage real trains on available sidings and place a physically admitted service on approach before the scene is visible. A halt without sidings keeps its two running tracks and gets real passing stock and platform foot traffic, not fake parked trains. Ordinary portal, signal, turnout and scheduling rules remain authoritative afterwards.
- The dispatcher may clear a staged train while the player observes at the platform. It cannot grant an occupied path, break a throat reservation or move an already visible train. A driver requesting their own departure still receives the existing priority treatment.
- Recorded announcements, dispatcher messages, spatial horns and passenger activity follow physical moves or route authorities, with cooldowns and short event buffers. Player passenger transactions, existing station geometry and audio controls are retained.

Verification:
- `tests/living-network-matrix.cjs` checks 23,760 quote/stock inputs covering all 8 locomotives, freight categories, passenger express limits and counts. It independently simulates 54 directional starts across all 28 full stations and 82 directional restarts across all 41 halts. That is not 23,760 full trips.
- `tests/kungur-cement-living-smoke.cjs`: winter 23:00, VL10 with 16 cement wagons to Mulyanka, first stays at the platform with scheduled traffic, then completes the freight job.
- `tests/station-walkers-b300.cjs`: deterministic platform movement, terrain/obstacle boundaries, no changes to player boarding or the actor draw budget.
- `tests/actual-station-audio-smoke.cjs`: loaded mobile Chromium; heard a real nearby announcement / departure horn / dispatcher route, rejected stale or invented events.
- Full passenger and freight trips, terminal departure regression and route signal fixtures are kept separately. Mobile Chromium testing does not guarantee frame timing in native Android Telegram.
