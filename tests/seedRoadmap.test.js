import { describe, expect, it, vi } from 'vitest';
import { ensureGlobalContent, ROADMAP_SOURCE } from '../server/seedRoadmap.js';

function table(rows) {
  const records = new Map(rows.map(row => [row.id, row]));
  return {
    records,
    createMany: ({ data, skipDuplicates }) => () => {
      for (const row of data) {
        if (skipDuplicates && records.has(row.id)) continue;
        records.set(row.id, row);
      }
    },
  };
}

describe('Roadmap startup', () => {
  it('repairs missing topics and patterns and preserves existing IDs, counters and custom content', async () => {
    const topic = { id: 't-0-arrays', name: 'Arrays' };
    const pattern = { id: 'p-0-1-hashing', topicId: topic.id, name: 'Hashing', seqCounter: 12 };
    const custom = { id: 'custom', name: 'Personal', createdBy: 'viewer' };
    const prisma = {
      topic: table([topic, custom]),
      pattern: table([pattern]),
      $transaction: vi.fn(operations => operations.forEach(apply => apply())),
    };

    for (let run = 0; run < 2; run++) {
      await ensureGlobalContent(prisma);
      expect(prisma.topic.records.size).toBe(Object.keys(ROADMAP_SOURCE).length + 1);
      expect(prisma.topic.records.get(topic.id)).toBe(topic);
      expect(prisma.topic.records.get(custom.id)).toBe(custom);
      expect(prisma.pattern.records.get(pattern.id)).toBe(pattern);
      expect(prisma.pattern.records.get('p-0-0-traversal')).toMatchObject({ topicId: topic.id });
      const patterns = [...prisma.pattern.records.values()];
      expect(patterns).toHaveLength(Object.values(ROADMAP_SOURCE).flat().length);
      for (const row of prisma.topic.records.values()) {
        if (row.createdBy) continue;
        const names = patterns.filter(p => p.topicId === row.id).map(p => p.name);
        expect(names.sort()).toEqual([...ROADMAP_SOURCE[row.name]].sort());
      }
    }
    expect(prisma.$transaction).toHaveBeenCalledTimes(2);
  });
});
