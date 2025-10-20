# Perf instrumentation

What we capture:
- app_tti: duration between `app_start` and `app_interactive` (first layout).
- list_fps_avg: average FPS while `HomeListScreen` is mounted (DEV only).
- image_cache_hit: future image cache stats.

How it works:
- `markPerformance('app_start')` is called at module load in `App.tsx`.
- On first layout/effect, `markPerformance('app_interactive')` then `measureTtiAndTrack()` sends analytics.
- `trackFps(cb)` starts a RAF loop in DEV and calls `cb(avg)` on cleanup; `HomeListScreen` forwards to analytics.

Config:
- Set `PERF_TTI_THRESHOLD_MS` to enforce a threshold in tests/CI.
- Script: `pnpm perf:tti` runs the TTI test with threshold 2500ms.

Notes:
- All analytics is subject to consent gate (see Spec 009/012). In tests, logs are stubbed.

## Notifications — OS limits & fallback
- iOS: precise scheduling may drift; background execution limits apply. Local notifications are reliable close to the trigger time but not guaranteed.
- Android: exact alarms require special permissions on recent versions; local notifications are generally delivered but can be delayed by battery optimizations.
- Fallbacks: if permission refused, show in-app reminders and calendar copy CTA.


