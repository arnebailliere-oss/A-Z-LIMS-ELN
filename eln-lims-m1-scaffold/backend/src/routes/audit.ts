import { Router } from 'express';
import { prisma } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

export const auditRouter = Router();
auditRouter.use(requireAuth);

auditRouter.get('/', async (req, res) => {
  const entity = (req.query.entity as string) || undefined;
  const entityId = (req.query.entityId as string) || undefined;
  const where: any = {};
  if (entity) where.entity = entity;
  if (entityId) where.entityId = entityId;
  const items = await prisma.auditLog.findMany({
    where,
    include: { user: true },
    orderBy: { createdAt: 'desc' },
    take: 200
  });
  res.json({ items });
});
