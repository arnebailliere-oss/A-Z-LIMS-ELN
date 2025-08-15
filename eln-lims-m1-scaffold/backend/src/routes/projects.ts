import { Router } from 'express';
import { prisma } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { audit } from '../middleware/audit.js';

export const projectsRouter = Router();
projectsRouter.use(requireAuth);

projectsRouter.get('/', async (req, res) => {
  const page = parseInt((req.query.page as string) || '1');
  const pageSize = parseInt((req.query.pageSize as string) || '20');
  const q = (req.query.q as string) || '';
  const where = q ? { name: { contains: q, mode: 'insensitive' as const } } : {};
  const [items, total] = await Promise.all([
    prisma.project.findMany({ where, skip: (page-1)*pageSize, take: pageSize, orderBy: { createdAt: 'desc' } }),
    prisma.project.count({ where })
  ]);
  res.json({ items, total, page, pageSize });
});

projectsRouter.post('/', async (req: any, res) => {
  const { name, description } = req.body;
  const created = await prisma.project.create({ data: { name, description } });
  await audit('CREATE', 'Project', created.id, null, created, req.user?.id);
  res.json(created);
});

projectsRouter.put('/:id', async (req: any, res) => {
  const id = req.params.id;
  const before = await prisma.project.findUnique({ where: { id } });
  const updated = await prisma.project.update({ where: { id }, data: { name: req.body.name, description: req.body.description } });
  await audit('UPDATE', 'Project', id, before, updated, req.user?.id);
  res.json(updated);
});

projectsRouter.delete('/:id', async (req: any, res) => {
  const id = req.params.id;
  const before = await prisma.project.findUnique({ where: { id } });
  await prisma.project.delete({ where: { id } });
  await audit('DELETE', 'Project', id, before, null, req.user?.id);
  res.json({ ok: true });
});
