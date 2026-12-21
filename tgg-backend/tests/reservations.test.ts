import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/server';
import { loginAsCustomer, loginAsMerchant } from './helpers';

describe('Reservations', () => {
  it('create → checkout generates QR → validate pickup', async () => {
    const accessToken = await loginAsCustomer();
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
    const merchantToken = await loginAsMerchant();
    const validate = await request(app).post('/pickup/validate').set('Authorization', `Bearer ${merchantToken}`).send({ payload, sig });
    expect([200,409]).toContain(validate.status);
  });
});





