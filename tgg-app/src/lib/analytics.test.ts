import { analytics } from './analytics';

describe('analytics consent gate', () => {
  it('does not emit events without consent', () => {
    const spy = jest.spyOn(console, 'log');
    analytics.setConsent(false);
    analytics.track('app_tti', { durationMs: 1000 });
    expect(spy).not.toHaveBeenCalledWith('[analytics]', 'app_tti', expect.any(Object));
  });

  it('emits events after consent', () => {
    const spy = jest.spyOn(console, 'log');
    analytics.setConsent(true);
    analytics.track('app_tti', { durationMs: 1000 });
    expect(spy).toHaveBeenCalled();
  });
});


