import { calculateNextRevision, DEFAULT_INTERVALS } from '../../shared/revision.js';
import express from 'express';
import { evaluateSemanticAnswer } from '../semanticEvaluator.js';

// Topics/patterns visible to a user = global curriculum (createdBy null) + their own custom rows.
function scopeTopics(prisma, userId) {
  return prisma.topic.findMany({
    where: { OR: [{ createdBy: null }, { createdBy: userId }] },
    orderBy: { order: 'asc' },
  });
}

function scopePatterns(prisma, userId) {
  return prisma.pattern.findMany({
    where: { OR: [{ createdBy: null }, { createdBy: userId }] },
    orderBy: { order: 'asc' },
  });
}

function loadProblems(prisma) {
  return prisma.patternHuntProblem.findMany({
    orderBy: { order: 'asc' },
    select: { id: true, title: true, difficulty: true, problemLink: true, patternName: true },
  });
}

function attachCounts(topics, patterns, groups) {
  const topicNames = new Map(topics.map(t => [t.id, t.name]));
  const counts = new Map();
  for (const { topicName, patternName, _count } of groups) {
    if (!counts.has(topicName)) counts.set(topicName, new Map());
    counts.get(topicName).set(patternName, _count._all);
  }
  return patterns.map(pattern => ({
    ...pattern,
    phCount: counts.get(topicNames.get(pattern.topicId))?.get(pattern.name) ?? 0,
  }));
}

function findAttempt(questions, problem) {
  return questions.find(q => q.keyConcept === problem.title)
    ?? questions.find(q => !q.isPatternHunt && (
      (problem.problemLink && q.problemLink === problem.problemLink) || q.notes?.includes(problem.title)
    ));
}

function patternHuntData(phProblems, userQuestions, patterns) {
  // Regrade saved answers with today's rubric without writing to the user's history.
  const questions = userQuestions.map(question => ({ ...question }));
  const problems = phProblems.map(prob => {
    const matchingQ = findAttempt(questions, prob);
    let evaluation;
    if (matchingQ?.userPatternInput && prob.patternName) {
      evaluation = evaluateSemanticAnswer(matchingQ.userPatternInput, prob.patternName, prob.title);
      matchingQ.recognitionCorrect = evaluation.validApproach;
      matchingQ.recognitionCredit = evaluation.credit;
    }

    return {
      id: prob.id,
      title: prob.title,
      difficulty: prob.difficulty,
      problemLink: prob.problemLink,
      // Internal patternName is NOT exposed to enforce hidden pattern requirement!
      userProgress: matchingQ ? {
        questionId: matchingQ.id,
        status: matchingQ.status,
        confidence: matchingQ.confidence,
        lastSolvedAt: matchingQ.lastSolvedAt,
        timeTaken: matchingQ.timeTaken,
        neededHint: matchingQ.neededHint,
        userPatternInput: matchingQ.userPatternInput || '',
        recognitionCorrect: matchingQ.recognitionCorrect,
        recognitionCredit: matchingQ.recognitionCredit,
        evaluation,
        notes: matchingQ.notes?.replace(/^\[Pattern Hunt Input: .*\]$/gm, '').trimEnd(),
      } : null,
    };
  });

  // Analyze weak spots based on pattern recognition accuracy
  const weakSpots = [];

  for (const pat of patterns) {
    const patQs = questions.filter(q => q.patternId === pat.id && q.userPatternInput);
    if (patQs.length > 0) {
      const totalAttempts = patQs.length;
      const points = patQs.reduce((sum, q) => sum + (q.recognitionCredit ?? Number(q.recognitionCorrect === true)), 0);
      const accuracy = Math.round((points / totalAttempts) * 100);
      const hintsCount = patQs.filter(q => q.neededHint).length;

      if (accuracy < 70 || hintsCount >= 2) {
        weakSpots.push({
          patternName: pat.name,
          accuracy,
          totalAttempts,
          hintsCount,
          insight: `Your pattern recognition for ${pat.name} may need more practice. Recognition score: ${accuracy}% across ${totalAttempts} problem(s).`,
        });
      }
    }
  }

  return { questions, problems, weakSpots };
}

function parseSettings(record) {
  return {
    greenIntervals: record.greenIntervals.split(',').map(n => parseInt(n.trim(), 10)),
    yellowIntervals: record.yellowIntervals.split(',').map(n => parseInt(n.trim(), 10)),
    redIntervals: record.redIntervals.split(',').map(n => parseInt(n.trim(), 10)),
    growthFactor: record.growthFactor,
    masteryMinQuestions: record.masteryMinQuestions,
    masteryGreenPct: record.masteryGreenPct,
    comfortableGreenPct: record.comfortableGreenPct,
    weakYellowPct: record.weakYellowPct,
  };
}

async function loadSettings(prisma, userId) {
  const existing = await prisma.settings.findUnique({ where: { userId } });
  if (existing) return existing;
  try {
    return await prisma.settings.create({
      data: {
        userId,
        greenIntervals: DEFAULT_INTERVALS.greenIntervals.join(','),
        yellowIntervals: DEFAULT_INTERVALS.yellowIntervals.join(','),
        redIntervals: DEFAULT_INTERVALS.redIntervals.join(','),
      },
    });
  } catch (err) {
    // Concurrent first loads can race to create the same settings row.
    if (err.code !== 'P2002') throw err;
    return prisma.settings.findUniqueOrThrow({ where: { userId } });
  }
}

export function createTrackerRouter(prisma, authenticate) {
  const router = express.Router();
  router.use(authenticate);

  router.get('/data', async (req, res) => {
    try {
      const userId = req.user.id;
      const [topics, patterns, questions, revisions, settings, groups, problems] = await Promise.all([
        scopeTopics(prisma, userId),
        scopePatterns(prisma, userId),
        prisma.question.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } }),
        prisma.revision.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } }),
        loadSettings(prisma, userId),
        prisma.patternHuntProblem.groupBy({
          by: ['topicName', 'patternName'],
          _count: { _all: true },
        }),
        loadProblems(prisma),
      ]);

      res.json({
        user: req.user,
        topics,
        patterns: attachCounts(topics, patterns, groups),
        revisions,
        settings: parseSettings(settings),
        ...patternHuntData(problems, questions, patterns),
      });
    } catch (err) {
      console.error('Fetch data error:', err);
      res.status(500).json({ error: 'Failed to fetch tracker data' });
    }
  });

  // POST /api/pattern-hunt/submit - submit attempt/solve for a pattern hunt problem
  router.post('/pattern-hunt/submit', async (req, res) => {
    try {
      const userId = req.user.id;
      const { problemId, status, confidence, lastSolvedAt, timeTaken, neededHint, keyConcept, notes } = req.body;

      if (!['Green', 'Yellow', 'Red'].includes(confidence)) {
        return res.status(400).json({ error: 'Confidence (Green/Yellow/Red) is required to log an attempt' });
      }

      if (typeof keyConcept !== 'string' || !keyConcept.trim()) {
        return res.status(400).json({ error: 'Describe your approach before submitting.' });
      }
      const problem = await prisma.patternHuntProblem.findUnique({ where: { id: problemId } });
      if (!problem) {
        return res.status(404).json({ error: 'Pattern hunt problem not found' });
      }

      const evalResult = evaluateSemanticAnswer(keyConcept, problem.patternName, problem.title);
      const recognitionCorrect = evalResult.validApproach;

      // Resolve topic/pattern: user's custom first, then global curriculum.
      const userTopic = await prisma.topic.findFirst({ where: { createdBy: userId, name: problem.topicName } })
        || await prisma.topic.findFirst({ where: { createdBy: null, name: problem.topicName } })
        || await prisma.topic.findFirst({ where: { createdBy: null } });

      const userPattern = await prisma.pattern.findFirst({ where: { createdBy: userId, name: problem.patternName } })
        || await prisma.pattern.findFirst({ where: { createdBy: null, name: problem.patternName } })
        || await prisma.pattern.findFirst({ where: { createdBy: null } });

      if (!userTopic || !userPattern) {
        return res.status(500).json({ error: 'Pattern roadmap mapping error' });
      }

      const [userQuestions, settings] = await Promise.all([
        prisma.question.findMany({ where: { userId } }),
        loadSettings(prisma, userId),
      ]);
      const existingQ = findAttempt(userQuestions, problem);

      const nextRevision = lastSolvedAt
        ? calculateNextRevision(confidence, existingQ?.revisionCount ?? 0, lastSolvedAt, parseSettings(settings))
        : existingQ?.nextRevision ?? null;

      let questionRecord;

      if (existingQ) {
        questionRecord = await prisma.question.update({
          where: { id: existingQ.id },
          data: {
            status,
            confidence: confidence || null,
            lastSolvedAt: lastSolvedAt || null,
            timeTaken: timeTaken === '' || timeTaken === undefined ? null : Number(timeTaken),
            neededHint: !!neededHint,
            keyConcept: problem.title,
            notes: notes || null,
            userPatternInput: keyConcept || null,
            recognitionCorrect,
            isPatternHunt: true,
            nextRevision,
          },
        });
      } else {
        // Per-user sequence counter avoids races on the shared global pattern's seqCounter.
        const existingCount = await prisma.question.count({ where: { userId, patternId: userPattern.id } });
        const seq = existingCount + 1;

        questionRecord = await prisma.question.create({
          data: {
            userId,
            topicId: userTopic.id,
            patternId: userPattern.id,
            seq,
            difficulty: problem.difficulty,
            status,
            confidence: confidence || null,
            lastSolvedAt: lastSolvedAt || null,
            timeTaken: timeTaken === '' || timeTaken === undefined ? null : Number(timeTaken),
            neededHint: !!neededHint,
            keyConcept: problem.title,
            notes: notes || null,
            problemLink: problem.problemLink || null,
            userPatternInput: keyConcept || null,
            recognitionCorrect,
            isPatternHunt: true,
            nextRevision,
            revisionCount: 0,
          },
        });
      }

      const [questions, patterns, problems] = await Promise.all([
        prisma.question.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } }),
        scopePatterns(prisma, userId),
        loadProblems(prisma),
      ]);

      res.json({
        success: true,
        recognitionCorrect,
        expectedPattern: evalResult.expectedPattern,
        evaluation: evalResult,
        question: { ...questionRecord, recognitionCredit: evalResult.credit },
        ...patternHuntData(problems, questions, patterns),
      });
    } catch (err) {
      console.error('Submit pattern hunt error:', err);
      res.status(500).json({ error: 'Failed to submit pattern hunt attempt' });
    }
  });

  // DELETE /api/questions/:id
  router.delete('/questions/:id', async (req, res) => {
    try {
      const userId = req.user.id;
      const { id } = req.params;
      const q = await prisma.question.findFirst({ where: { id, userId } });
      if (!q) return res.status(404).json({ error: 'Question not found' });

      await prisma.revision.deleteMany({ where: { questionId: id, userId } });
      await prisma.question.delete({ where: { id } });

      res.json({ success: true });
    } catch {
      res.status(500).json({ error: 'Failed to delete question' });
    }
  });

  // POST /api/revisions - Submit Revision
  router.post('/revisions', async (req, res) => {
    try {
      const userId = req.user.id;
      const { questionId, actualRevisionDate, confidence, result, previousIntervalDays, nextIntervalDays, nextRevision } = req.body;

      const q = await prisma.question.findFirst({ where: { id: questionId, userId } });
      if (!q) return res.status(404).json({ error: 'Question not found' });

      const revision = await prisma.revision.create({
        data: {
          userId,
          questionId,
          revisionNumber: q.revisionCount + 1,
          scheduledRevisionDate: q.nextRevision || actualRevisionDate,
          actualRevisionDate,
          confidence,
          result: result || 'Solved',
          previousIntervalDays: previousIntervalDays || 0,
          nextIntervalDays: nextIntervalDays || 0,
        },
      });

      const updatedQ = await prisma.question.update({
        where: { id: questionId },
        data: {
          confidence,
          lastRevisedAt: actualRevisionDate,
          nextRevision,
          revisionCount: q.revisionCount + 1,
        },
      });

      res.json({ revision, question: updatedQ });
    } catch (err) {
      console.error('Submit revision error:', err);
      res.status(500).json({ error: 'Failed to submit revision' });
    }
  });

  // PUT /api/settings
  router.put('/settings', async (req, res) => {
    try {
      const userId = req.user.id;
      const { greenIntervals, yellowIntervals, redIntervals, growthFactor, masteryMinQuestions, masteryGreenPct, comfortableGreenPct, weakYellowPct } = req.body;

      const record = await prisma.settings.upsert({
        where: { userId },
        update: {
          greenIntervals: Array.isArray(greenIntervals) ? greenIntervals.join(',') : greenIntervals,
          yellowIntervals: Array.isArray(yellowIntervals) ? yellowIntervals.join(',') : yellowIntervals,
          redIntervals: Array.isArray(redIntervals) ? redIntervals.join(',') : redIntervals,
          growthFactor: Number(growthFactor) || 1.6,
          masteryMinQuestions: Number(masteryMinQuestions) || 3,
          masteryGreenPct: Number(masteryGreenPct) || 0.7,
          comfortableGreenPct: Number(comfortableGreenPct) || 0.5,
          weakYellowPct: Number(weakYellowPct) || 0.4,
        },
        create: {
          userId,
          greenIntervals: Array.isArray(greenIntervals) ? greenIntervals.join(',') : greenIntervals,
          yellowIntervals: Array.isArray(yellowIntervals) ? yellowIntervals.join(',') : yellowIntervals,
          redIntervals: Array.isArray(redIntervals) ? redIntervals.join(',') : redIntervals,
          growthFactor: Number(growthFactor) || 1.6,
          masteryMinQuestions: Number(masteryMinQuestions) || 3,
          masteryGreenPct: Number(masteryGreenPct) || 0.7,
          comfortableGreenPct: Number(comfortableGreenPct) || 0.5,
          weakYellowPct: Number(weakYellowPct) || 0.4,
        },
      });

      res.json({ settings: parseSettings(record) });
    } catch {
      res.status(500).json({ error: 'Failed to save settings' });
    }
  });

  return router;
}