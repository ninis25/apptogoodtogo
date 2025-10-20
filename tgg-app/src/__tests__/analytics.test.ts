import { analytics } from '../lib/analytics';

describe('analytics consent', () => {
  it('blocks events when consent=false', () => {
    const spy = jest.spyOn(console, 'log');
    analytics.setConsent(false);
    analytics.track('payment_success', { id: 'p1' });
    expect(spy).not.toHaveBeenCalled();
  });
});


