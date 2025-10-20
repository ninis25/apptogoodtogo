import { markPerformance, measureTtiAndTrack, performanceMarks, trackFps } from './perf/metrics';
import { analytics } from './analytics';

describe('perf metrics', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2024-01-01T00:00:00Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('marks and measures TTI', () => {
    const spy = jest.spyOn(analytics, 'track');
    markPerformance('app_start');
    jest.advanceTimersByTime(1500);
    markPerformance('app_interactive');
    measureTtiAndTrack('app_start', 'app_interactive');
    expect(spy).toHaveBeenCalledWith('app_tti', expect.objectContaining({ durationMs: 1500 }));
    expect(performanceMarks.app_start).toBeDefined();
  });

  it('computes FPS average in DEV', () => {
    // @ts-expect-error define raf in test env
    global.requestAnimationFrame = (cb: Function) => setTimeout(() => cb(Date.now()), 16) as unknown as number;
    // @ts-expect-error define cancel raf
    global.cancelAnimationFrame = (id: number) => clearTimeout(id as unknown as any);
    const onAvg = jest.fn();
    const stop = trackFps(onAvg);
    jest.advanceTimersByTime(1600); // ~100 frames at 60fps
    stop();
    expect(onAvg).toHaveBeenCalled();
  });
});


