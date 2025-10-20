import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import app from '../src/server';

describe('Auth', () => {
  let refreshToken = '';
  it('registers', async () => {
    const res = await request(app).post('/auth/register').send({ email: 'test@e.com', password: 'secret123', deviceId: 'dev-123456' });
    expect(res.status).toBe(201);
    expect(res.body.accessToken).toBeTruthy();
    refreshToken = res.body.refreshToken;
  });
  it('logs in', async () => {
    const res = await request(app).post('/auth/login').send({ email: 'test@e.com', password: 'secret123', deviceId: 'dev-123456' });
    expect(res.status).toBe(200);
    expect(res.body.accessToken).toBeTruthy();
  });
  it('refreshes token', async () => {
    const res = await request(app).post('/auth/refresh').send({ refreshToken, deviceId: 'dev-123456' });
    expect(res.status).toBe(200);
    expect(res.body.accessToken).toBeTruthy();
    refreshToken = res.body.refreshToken;
  });
  it('logout revokes refresh', async () => {
    const res = await request(app).post('/auth/logout').send({ refreshToken });
    expect(res.status).toBe(200);
  });
});





