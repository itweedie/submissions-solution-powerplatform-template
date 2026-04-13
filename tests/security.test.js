import request from 'supertest';
import express from 'express';
import { setupSecurity } from '../src/server/security/middleware.js';

describe('Security middleware', () => {
  let app;
  beforeEach(() => {
    app = express();
    setupSecurity(app);
    app.get('/test', (req, res) => res.json({ ok: true }));
  });

  test('X-Powered-By is removed', async () => {
    const res = await request(app).get('/test');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });

  test('Content-Security-Policy header is present', async () => {
    const res = await request(app).get('/test');
    expect(res.headers['content-security-policy']).toBeDefined();
  });

  test('X-Content-Type-Options is nosniff', async () => {
    const res = await request(app).get('/test');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });

  test('Permissions-Policy header is present', async () => {
    const res = await request(app).get('/test');
    expect(res.headers['permissions-policy']).toBeDefined();
  });

  test('Referrer-Policy is set', async () => {
    const res = await request(app).get('/test');
    expect(res.headers['referrer-policy']).toBeDefined();
  });
});
