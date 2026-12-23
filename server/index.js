import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'node:crypto';
import { pinoHttp } from 'pino-http';
import { PrismaClient } from '@prisma/client';
import { config } from './config.js';
import { logger } from './logger.js';
import { createAuthRouter } from './routes/auth.js';
import { createTrackerRouter } from './routes/tracker.js';
import { ensurePatternHuntSeed } from './seedPatternHunt.js';
import { ensureGlobalContent } from './seedRoadmap.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp(prismaInstance = new PrismaClient()) {
  const app = express();
  const prisma = prismaInstance;

  // Trust proxy so req.ip and rate limits are correct behind Render/App Runner proxies.
  app.set('trust proxy', 1);

  // Structured HTTP request logging with unique request IDs & redaction
  app.use(
    pinoHttp({
      logger,
      genReqId: (req) => req.headers['x-request-id'] || crypto.randomUUID(),
      customLogLevel: (req, res, err) => {
        if (res.statusCode >= 500 || err) return 'error';
        if (res.statusCode >= 400) return 'warn';
        return 'info';
      },
      autoLogging: {
        ignore: (req) => req.url === '/health',
      },
    })
  );

  // Liveness probe (does not touch the database - fast and deterministic)
  app.get('/health', (req, res) => {
    res.status(200).json({
      status: 'ok',
      uptime: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    });
  });

  // Readiness probe (verifies database connectivity)
  app.get('/ready', async (req, res) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      res.status(200).json({
        status: 'ready',
        database: 'connected',
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      logger.error({ err }, 'Readiness check failed: DB unavailable');
      res.status(503).json({
        status: 'not_ready',
        database: 'disconnected',
        error: 'Database connection failed',
      });
    }
  });

  // Security headers
  app.use(
    helmet({
      contentSecurityPolicy: config.isProd ? undefined : false,
      crossOriginEmbedderPolicy: false,
    })
  );

  // CORS: only allow configured origins
  app.use(
    cors({
      origin: config.corsOrigin,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept', 'X-Request-Id'],
    })
  );

  app.use(express.json({ limit: '100kb' }));
  app.use(cookieParser());

  // Global rate limit for all API requests
  const globalLimiter = rateLimit({
    windowMs: config.rateLimit.windowMs,
    max: config.rateLimit.max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests. Please try again later.' },
  });
  app.use('/api', globalLimiter);

  // Setup routes
  const { router: authRouter, authenticate, adminRouter } = createAuthRouter(prisma);
  const trackerRouter = createTrackerRouter(prisma, authenticate);

  app.use('/api/auth', authRouter);
  app.use('/api/admin/users', adminRouter);
  app.use('/api', trackerRouter);

  // Serve client in production (built dist/)
  if (config.isProd) {
    const distPath = path.join(__dirname, '../dist');
    app.use(express.static(distPath, { maxAge: '1d', index: false }));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Central error handler: never leak stack traces in production
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status || err.statusCode || (err.type === 'entity.too.large' ? 413 : 500);
    if (status >= 500) {
      logger.error({ err, reqId: req.id }, 'Unhandled server error');
    }
    res.status(status).json({
      error: status >= 500 ? 'Internal server error' : err.message,
    });
  });

  return { app, prisma };
}

export async function startServer(portToTry = config.port) {
  const { app, prisma } = createApp();

  // Serve requests only once both datasets are available.
  await ensureGlobalContent(prisma);
  await ensurePatternHuntSeed(prisma);

  const server = app.listen(portToTry, '0.0.0.0', () => {
    logger.info(
      { port: portToTry, env: config.isProd ? 'production' : 'development' },
      `CodeCance API Server running on port ${portToTry}`
    );
  });

  // Graceful shutdown handler
  const shutdown = (signal) => {
    logger.info({ signal }, 'Graceful shutdown initiated');
    server.close(async () => {
      logger.info('HTTP server closed, stopping database connections');
      try {
        await prisma.$disconnect();
        logger.info('Prisma disconnected successfully. Exiting.');
        process.exit(0);
      } catch (err) {
        logger.error({ err }, 'Error disconnecting Prisma during shutdown');
        process.exit(1);
      }
    });

    // Force shutdown after timeout if connections hang
    setTimeout(() => {
      logger.fatal('Forceful shutdown: connections did not close in time');
      process.exit(1);
    }, 10000).unref();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      if (config.isProd) {
        logger.fatal(`Port ${portToTry} is already in use. Exiting.`);
        process.exit(1);
      }
      logger.warn(`Port ${portToTry} already in use. Trying ${portToTry + 1}...`);
      portToTry++;
      server.listen(portToTry, '0.0.0.0');
    } else {
      logger.fatal({ err }, 'Server startup error');
      process.exit(1);
    }
  });

  return { server, app, prisma };
}

// Auto-start when executed directly
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  startServer().catch(err => {
    logger.fatal({ err }, 'Server initialization failed');
    process.exit(1);
  });
}
