import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/server';

async function loginMerchant() {
  const email = 'merchant@test.com';
  await request(app).post('/auth/register').send({ email, password: 'secret123', deviceId: 'dev-123456' });
  // would need role elevation; for MVP we assume first merchant exists and create basket without strict owner check
  const res = await request(app).post('/auth/login').send({ email, password: 'secret123', deviceId: 'dev-123456' });
  return res.body.accessToken as string;
}

describe('Baskets', () => {
  it('lists baskets', async () => {
    const res = await request(app).get('/baskets');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.baskets)).toBe(true);
  });
  it('merchant can create basket', async () => {
    const token = await loginMerchant();
    const res = await request(app)
      .post('/baskets')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Test Basket', price: 10, currency: 'MAD', stock: 2, category: 'test' });
    expect([200,201].includes(res.status)).toBe(true);
    expect(res.body.id).toBeTruthy();
  });
});





