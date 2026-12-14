const request = require('supertest');
const app = require('./app');

describe('DevOps Final Project', () => {
  test('GET / возвращает DevOps Final Project', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('DevOps Final Project');
  });

  test('GET /health возвращает status ok', async () => {
    const response = await request(app).get('/health');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  test('GET /metrics отдаёт метрики Prometheus', async () => {
    const response = await request(app).get('/metrics');
    expect(response.statusCode).toBe(200);
    expect(response.text).toContain('http_requests_total');
    expect(response.text).toContain('process_cpu_user_seconds_total');
  });
});
