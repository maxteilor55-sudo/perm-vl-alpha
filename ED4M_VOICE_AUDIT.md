# ED4M voice coverage

Matched actual game contract: Пермь II → Кунгур, ЭД4М, onboard, environment and dispatch enabled. A true stop at 1436 км is reached by the normal automatic driving/boarding logic. Both unmodified 2.0.8 and 3.0.1 play the named Perm II PA and the onboard door clip but do not give a station loudspeaker arrival line at this operating halt under the same conditions. The old generic venue announcements did not act as a confirmed arrival trigger. This is not a reproduction of universal loss of audio.

The candidate uses already recorded events for the player's actual local arrivals and its first genuine outbound movement from staffed stations. It uses existing whole voice clips, not runtime speech generation. Boarding and local PA don't overlap; real dispatcher instructions take priority. There are per-event identifiers and local cooldowns, no idle announcement fabrication, and all three existing mixer zeros and master switches remain effective.

Mobile Chromium test: ed4m-voices-smoke.cjs. Includes explicit expected build identity/patch marker; no native Android Telegram claim.
