# Beta 2.0.1: Екатеринбург → Пермь II

Original release baseline: Beta 2.0, `f34adc5`. The user reported 1–3 FPS before leaving Екатеринбург-Пассажирский in Android Telegram. The test environment is mobile-emulated Chromium with SwiftShader, **not** an Android phone or Telegram's native WebView.

## Correctness and cost

- The fallback edge pass disabled depth testing and did not restore it before the next game frame. Geometry could render incorrectly after the first frame; comparing those broken frames solely on speed would be misleading.
- Removed the per-frame WebGL buffer validation in the driver's cab and synchronous blending/depth queries in coach glazing. Validate two-orientation controls, native and fallback antialiasing and leave the geometry visible.
- Split indexed opaque landscape from the train/door/window shader. The opaque path omits discard branches dedicated to moving stock; the original colour, geometry, lamps, texture, fog and resolution remain.
- Fixed-step route logic skips unnecessary nearby-lane comparisons. Four paired 6,500-tick traces matched every compared position, speed, signal, lock and bot in both directions. These are CPU traces, not frame-rate claims.
- The timed first-scene preparation keeps waiting while the worker is active or uploads are progressing, with an absolute upper bound and the original manual skip. This prevents a healthy but slow load from being abandoned at nine seconds.

## Component A/B, same loaded Екатеринбург scene

Five alternating GPU-completed samples per mode, low quality, mobile Chromium at device scale factor 1, native antialiasing. One candidate component was toggled within the same page. This is not a forecast of the FPS of the entire release or of a phone. Median completed frame times:

| Mode | Original scenery shader | Opaque scenery shader |
| --- | ---: | ---: |
| Day, exterior | 100.7 ms | 76.7 ms |
| Day, driver | 228.3 ms | 218.8 ms |
| Night, exterior | 180.0 ms | 155.0 ms |
| Night, driver | 355.6 ms | 282.0 ms |

The captured frame buffers matched in these four conditions. Test sample size is small; use the script to repeat on the target device rather than generalizing these figures.

## Reproduce

Serve the repository over HTTP. Set `PERM_URL` to the build and `PERM_CHROMIUM_MODULE` to the installed Chromium helper module. For the A/B GPU test also set `PERM_BEFORE_URL` to a separate checkout of the baseline.

- `node tests/reverse-gpu-audit-smoke.cjs --native` and the same command without `--native` (forces no native MSAA).
- `node tests/opaque-scenery-smoke.cjs`, `node tests/slow-scene-start-smoke.cjs`.
- `node tests/loco-prototype-audit-smoke.cjs`, `node tests/rolling-stock-audit-smoke.cjs`.
- `node tests/route-signals-smoke.cjs`, `node tests/driving-touch-smoke.cjs`, `node tests/depot-focus-announcements-smoke.cjs`.
- `PERM_DT=0.008333333333333333 node tests/passenger-yekaterinburg-smoke.cjs` for штатный шаг, Пермь II → Екатеринбург. Set `PERM_REVERSE=1` for the reverse route. When the test advances physics faster than wall time, its result concerns route behavior only.

No target-device Android FPS was measured. Locomotive work refines existing models rather than replacing them wholesale. Original recordings and save format are unchanged.
