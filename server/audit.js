import { logger } from './logger.js';

export async function logAudit(prisma, { actorId, action, targetUserId = null, ip = null, metadata = null }) {
  try {
    await prisma.auditLog.create({
      data: {
        actorId,
        action,
        targetUserId,
        ip,
        metadata: metadata ? JSON.stringify(metadata) : null,
      },
    });
    logger.info({ audit: { actorId, action, targetUserId, ip } }, 'Audit event recorded');
  } catch (err) {
    // Audit logging must never break the main request flow.
    logger.error({ err, action, actorId }, 'Audit log write failed');
  }
}