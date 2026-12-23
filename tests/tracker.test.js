import { describe, expect, it, vi } from 'vitest';
import jwt from 'jsonwebtoken';
import request from 'supertest';
import { createApp } from '../server/index.js';
import { config } from '../server/config.js';

vi.mock('../server/config.js', async importOriginal => {
  const { config } = await importOriginal();
  return { config: { ...config, jwtSecret: 'tracker-test-key' } };
});

function session(role = 'USER') {
  const user = { id: 'viewer', role, isActive: true, emailVerified: true, passwordHash: 'private' };
  const prisma = {
    user: { findUnique: vi.fn().mockResolvedValue(user), findMany: vi.fn().mockResolvedValue([user]) },
    topic: { findMany: vi.fn().mockResolvedValue([{ id: 't', name: 'Arrays' }]) },
    pattern: { findMany: vi.fn().mockResolvedValue([{ id: 'p', topicId: 't', name: 'Hashing' }]) },
    question: { findMany: vi.fn().mockResolvedValue([]) },
    revision: { findMany: vi.fn().mockResolvedValue([]) },
    settings: { findUnique: vi.fn().mockResolvedValue({
      greenIntervals: '7,14', yellowIntervals: '3,7', redIntervals: '1,3',
    }) },
    patternHuntProblem: {
      findMany: vi.fn().mockResolvedValue([{ id: 'a', title: 'A', patternName: 'Hashing', topicName: 'Arrays' }]),
      groupBy: vi.fn().mockResolvedValue([
        { topicName: 'Arrays', patternName: 'Hashing', _count: { _all: 1 } },
        { topicName: 'Strings', patternName: 'Hashing', _count: { _all: 2 } },
      ]),
    },
    auditLog: { create: vi.fn() },
  };
  const token = jwt.sign({ userId: user.id }, config.jwtSecret);
  const { app } = createApp(prisma);
  return { prisma, client: request(app), cookie: config.cookieName + '=' + token };
}

describe('Tracker session', () => {
  it('combines scoped counts, progress and weak spots without exposing hidden fields', async () => {
    const { prisma, client, cookie } = session();
    prisma.question.findMany.mockResolvedValue([{
      id: 'q', keyConcept: 'A', patternId: 'p', userPatternInput: 'BFS', recognitionCorrect: false,
    }]);
    const { body } = await client.get('/api/data').set('Cookie', cookie).expect(200);
    expect(body.user.id).toBe('viewer');
    expect(body.user).not.toHaveProperty('passwordHash');
    expect(body.patterns[0].phCount).toBe(1);
    expect(body.problems[0]).toEqual({ id: 'a', title: 'A', userProgress: expect.objectContaining({ questionId: 'q' }) });
    expect(body.weakSpots[0].accuracy).toBe(0);
    expect(body.settings.greenIntervals).toEqual([7, 14]);
    expect(prisma.question.findMany).toHaveBeenCalledTimes(1);
    expect(prisma.patternHuntProblem.findMany).toHaveBeenCalledTimes(1);
  });

  it('mounts the admin panel at the client URL and enforces roles', async () => {
    const { client, cookie } = session('ADMIN');
    await client.get('/api/admin/users').set('Cookie', cookie).expect(200);
    await client.patch('/api/admin/users/viewer').set('Cookie', cookie).expect(400);
    await client.delete('/api/admin/users/viewer').set('Cookie', cookie).expect(400);
  });

  it('rejects a regular user at the admin URL', async () => {
    const { client, cookie } = session();
    await client.get('/api/admin/users').set('Cookie', cookie).expect(403);
  });
});

describe('Pattern Hunt scheduling', () => {
  it.each([
    ['Green', 0, '2028-03-09'],
    ['Yellow', 0, '2028-03-04'],
    ['Red', 0, '2028-03-01'],
    ['Green', 1, '2028-03-19'],
    ['Green', 2, '2028-03-29'],
  ])('uses the saved %s schedule at revision %i', async (confidence, revisionCount, expected) => {
    const { prisma, client, cookie } = session();
    prisma.settings.findUnique.mockResolvedValue({
      greenIntervals: '10,20', yellowIntervals: '5,10', redIntervals: '2,4', growthFactor: 1.5,
    });
    prisma.patternHuntProblem.findUnique = vi.fn().mockResolvedValue({
      id: 'a', title: 'A', topicName: 'Arrays', patternName: 'Hashing', difficulty: 'Easy',
    });
    prisma.topic.findFirst = vi.fn().mockResolvedValue({ id: 't' });
    prisma.pattern.findFirst = vi.fn().mockResolvedValue({ id: 'p' });
    if (revisionCount) {
      prisma.question.findMany.mockResolvedValue([{ id: 'q', keyConcept: 'A', revisionCount }]);
      prisma.question.update = vi.fn(({ data }) => data);
    } else {
      prisma.question.count = vi.fn().mockResolvedValue(0);
      prisma.question.create = vi.fn(({ data }) => data);
    }

    const { body } = await client.post('/api/pattern-hunt/submit').set('Cookie', cookie).send({
      problemId: 'a', confidence, status: 'Solved', keyConcept: 'hashing', lastSolvedAt: '2028-02-28',
    }).expect(200);
    expect(prisma.settings.findUnique).toHaveBeenCalledWith({ where: { userId: 'viewer' } });
    expect(body.question.nextRevision).toBe(expected);
  });
});
