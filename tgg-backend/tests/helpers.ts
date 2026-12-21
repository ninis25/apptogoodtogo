import request from 'supertest';
import { PrismaClient } from '@prisma/client';
import app from '../src/server';

const prisma = new PrismaClient();
const PASSWORD = 'secret123';
const DEVICE_ID = 'dev-123456';

export async function loginAsCustomer(): Promise<string> {
  const email = `customer_${Date.now()}@test.com`;
  await request(app).post('/auth/register').send({ email, password: PASSWORD, deviceId: DEVICE_ID });
  const res = await request(app).post('/auth/login').send({ email, password: PASSWORD, deviceId: DEVICE_ID });
  return res.body.accessToken;
}

export async function loginAsMerchant(): Promise<string> {
  const email = `merchant_${Date.now()}@test.com`;
  await request(app).post('/auth/register').send({ email, password: PASSWORD, deviceId: DEVICE_ID });
  // New accounts are customers: promote this one before logging in
  await prisma.user.update({ where: { email }, data: { role: 'MERCHANT' } });
  const res = await request(app).post('/auth/login').send({ email, password: PASSWORD, deviceId: DEVICE_ID });
  return res.body.accessToken;
}
