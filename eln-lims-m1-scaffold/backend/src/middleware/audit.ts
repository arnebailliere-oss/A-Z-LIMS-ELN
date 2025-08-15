import { prisma } from '../db.js';

export async function audit(action: string, entity: string, entityId: string | null, before: any, after: any, userId?: string) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: userId || null,
        action,
        entity,
        entityId: entityId || undefined,
        before,
        after,
      },
    });
  } catch (e) {
    console.error('Audit log failed', e);
  }
}
