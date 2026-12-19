# Beta 2.0.8: traffic at Yekaterinburg Passenger when the player is still

At a fresh start at Екатеринбург-Пассажирский, traffic has a local departure plan and an actual incoming ED4M on an independent road. The early arrival is created before the first gameplay frame; if an identical scheduled service has already been created outside the view, it can replace that off-screen instance, never a visible train. Later services use the regular traffic scheduler.

While the driver watches from the berth (stopped, manual, no traction), staged services do not wait just because the player is present. A departure still needs the existing throat reservation and full physical path clearance. A train whose path intersects an occupied section waits. If the player requests departure first, the original yield rule remains. Other stations, the renderer and depot controls are unchanged.

Run `tests/east-terminal-living-smoke.cjs` against the HTTP-served build in mobile Chromium. It starts a 16-coach Granit express, keeps the player at the platform, verifies completed movements and announcement events on multiple shifts, and verifies that a route through the player's physical train is refused. Route signals and long express end-to-end tests cover normal departures and scheduled service. No native Telegram FPS claim is made by this release.
