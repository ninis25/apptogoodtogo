import { formatMoney, toMinor } from '../lib/currency';

describe('currency', () => {
  it('formats MAD and EUR', () => {
    expect(formatMoney(2900, 'MAD')).toMatch(/29/);
    expect(formatMoney(1299, 'EUR')).toMatch(/12\.99|12,99/);
  });
  it('converts major→minor for Stripe payloads', () => {
    expect(toMinor(29, 'MAD')).toBe(2900);
    expect(toMinor(12.99, 'EUR')).toBe(1299);
  });
});


