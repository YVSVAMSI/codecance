import pino from 'pino';

export const logger = pino({
  level: process.env.LOG_LEVEL || (process.env.NODE_ENV === 'production' ? 'info' : 'debug'),
  redact: {
    paths: [
      'req.headers.authorization',
      'req.headers.cookie',
      'req.headers["set-cookie"]',
      'res.headers["set-cookie"]',
      'otp',
      'code',
      'password',
      'passwordHash',
      'otpHash',
      'token',
      'jwtSecret',
      '*.password',
      '*.passwordHash',
      '*.otp',
      '*.otpHash',
      '*.token'
    ],
    censor: '[REDACTED]'
  },
  base: {
    service: 'codecance-api',
    env: process.env.NODE_ENV || 'development'
  },
  timestamp: pino.stdTimeFunctions.isoTime
});
