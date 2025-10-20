import { parseReservationDeepLink } from '../lib/linking';

describe('parseReservationDeepLink', () => {
  it('extracts id from makly scheme', () => {
    const id = parseReservationDeepLink('makly://reservation/r1');
    expect(id).toBe('r1');
  });
});


