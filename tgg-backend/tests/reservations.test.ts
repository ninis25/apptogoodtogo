import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/server';

async function authCustomer() {
  const email = `c_${Date.now()}@test.com`;
  await request(app).post('/auth/register').send({ email, password: 'secret123', deviceId: 'dev-123456' });
  const res = await request(app).post('/auth/login').send({ email, password: 'secret123', deviceId: 'dev-123456' });
  return res.body;
}

describe('Reservations', () => {
  it('create → checkout generates QR → validate pickup', async () => {
    const { accessToken } = await authCustomer();
    // pick first basket id by creating one quickly
    const baskets = await request(app).get('/baskets');
    const basketId = baskets.body.baskets?.[0]?.id;
    const resv = await request(app).post('/reservations').set('Authorization', `Bearer ${accessToken}`).send({ basketId });
    expect(resv.status).toBe(200);
    const reservationId = resv.body.id;
    const intent = await request(app).post('/payments/intent').set('Authorization', `Bearer ${accessToken}`).send({ reservationId });
    expect(intent.status).toBe(200);
    const checkout = await request(app).post('/reservations/checkout').set('Authorization', `Bearer ${accessToken}`).send({ reservationId });
    expect(checkout.status).toBe(200);
    const qr: string = checkout.body.qr;
    expect(qr).toBeTruthy();
    const [payload, sig] = qr.split('.');
    const merchantLogin = await request(app).post('/auth/login').send({ email: 'merchant@test.com', password: 'secret123', deviceId: 'dev-123456' });
    const merchantToken = merchantLogin.body.accessToken;
    const validate = await request(app).post('/pickup/validate').set('Authorization', `Bearer ${merchantToken}`).send({ payload, sig });
    expect([200,409]).toContain(validate.status);
  });
});





