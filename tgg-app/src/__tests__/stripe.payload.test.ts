import { buildPaymentIntentBody } from '../lib/stripe';

describe('buildPaymentIntentBody', () => {
  it('creates currency-aware payload', () => {
    const body = buildPaymentIntentBody({ reservationId: 'r1', amountMajor: 29, currency: 'MAD' });
    expect(body).toEqual({ reservationId: 'r1', amountMinor: 2900, currency: 'MAD' });
  });
});


