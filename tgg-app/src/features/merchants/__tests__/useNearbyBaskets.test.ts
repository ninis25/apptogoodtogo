import { rest } from 'msw';
import { server } from '../../../tests/msw/server';

// Example placeholder hook test; replace when hook exists
describe('useNearbyBaskets (MSW)', () => {
  it('returns baskets from API', async () => {
    const res = await fetch('https://api.makly.local/baskets');
    const json = await res.json();
    expect(Array.isArray(json.baskets)).toBe(true);
    expect(json.baskets[0].id).toBe('b1');
  });
});


