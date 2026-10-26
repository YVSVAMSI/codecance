import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../server/index.js';

describe('Server health & readiness endpoints', () => {
  it('GET /health returns 200 with ok status and uptime without touching DB', async () => {
    // Mock prisma client to ensure database is not contacted
    const mockPrisma = {
      $queryRaw: vi.fn(),
    };

    const { app } = createApp(mockPrisma);
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(typeof res.body.uptime).toBe('number');
    expect(res.body.timestamp).toBeDefined();
    expect(mockPrisma.$queryRaw).not.toHaveBeenCalled();
  });

  it('GET /ready returns 200 when database connectivity succeeds', async () => {
    const mockPrisma = {
      $queryRaw: vi.fn().mockResolvedValue([{ '?column?': 1 }]),
    };

    const { app } = createApp(mockPrisma);
    const res = await request(app).get('/ready');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ready');
    expect(res.body.database).toBe('connected');
    expect(mockPrisma.$queryRaw).toHaveBeenCalledTimes(1);
  });

  it('GET /ready returns 503 when database connectivity fails', async () => {
    const mockPrisma = {
      $queryRaw: vi.fn().mockRejectedValue(new Error('Connection terminated')),
    };

    const { app } = createApp(mockPrisma);
    const res = await request(app).get('/ready');

    expect(res.status).toBe(503);
    expect(res.body.status).toBe('not_ready');
    expect(res.body.database).toBe('disconnected');
  });
});
