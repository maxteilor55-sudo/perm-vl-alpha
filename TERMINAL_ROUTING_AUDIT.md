# Beta 2.0.4: displayed tracks match dispatcher tracks

On westbound runs, the regular AI stock renderer created a temporary job with cargo and count but without the route direction. Geometry then fell back to the eastbound coordinate system: physically distinct sidings collapsed onto the main road on screen. The ED4M rendering branch kept the original job. This explains visible overlap despite a free route in the reconstructed case; it is not evidence that every earlier collision was purely visual.

The renderer preserves the route fields while substituting stock type and count. The dispatcher and renderer now agree on vehicle positions and yaw. Physical occupancy and signalling rules are unchanged. The reverse terminal requests at least two parked trains at a new start where safe berths are available; existing checks keep them on separate physical sidings, leave the player's road clear and hold departures until the player's tail is past the throat. Perm II's population policy is unchanged.

Run `tests/terminal-render-routing-smoke.cjs` against an HTTP-served checkout in mobile Chromium. The test samples 24 fresh shifts at each terminal and traces actual vehicle submissions in both directions. Beta 2.0.3 had 32 mismatched submissions in the sampled scenes; this build has zero. The test does not measure native Android Telegram FPS.
