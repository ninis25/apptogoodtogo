import { analytics } from '../lib/analytics';

describe('analytics queue + consent gate', () => {
  it('queues before consent and flushes after', () => {
    const spy = jest.spyOn(console, 'log');
    analytics.setConsent(false);
    analytics.track('view_basket', { id: 'b1' });
    expect(spy).not.toHaveBeenCalled();
    analytics.setConsent(true);
    expect(spy).toHaveBeenCalled();
  });
});


