import { Router } from 'express';
import { prisma } from '../db.js';
import { requireAuth, AuthedRequest } from '../middleware/auth.js';
import { audit } from '../middleware/audit.js';

export const experimentsRouter = Router();
experimentsRouter.use(requireAuth);

experimentsRouter.get('/', async (req, res) => {
  const page = parseInt((req.query.page as string) || '1');
  const pageSize = parseInt((req.query.pageSize as string) || '20');
  const q = (req.query.q as string) || '';
  const where: any = q ? { title: { contains: q, mode: 'insensitive' } } : {};
  const [items, total] = await Promise.all([
    prisma.experiment.findMany({
      where,
      include: { project: true, protocol: true, attachments: true, samples: { include: { sample: true } } },
      skip: (page-1)*pageSize,
      take: pageSize,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.experiment.count({ where })
  ]);
  res.json({ items, total, page, pageSize });
});

experimentsRouter.post('/', async (req: AuthedRequest, res) => {
  const { title, notes, projectId, protocolId, sampleIds, series } = req.body;
  const created = await prisma.experiment.create({
    data: {
      title, notes, projectId, protocolId: protocolId || null,
      createdById: req.user!.id,
      series: series || null,
      samples: sampleIds && sampleIds.length ? { create: sampleIds.map((id: string) => ({ sampleId: id })) } : undefined
    }
  });
  await audit('CREATE', 'Experiment', created.id, null, created, req.user?.id);
  res.json(created);
});

experimentsRouter.get('/:id', async (req, res) => {
  const id = req.params.id;
  const exp = await prisma.experiment.findUnique({
    where: { id },
    include: { project: true, protocol: true, attachments: true, samples: { include: { sample: true } }, instruments: { include: { instrument: true } } }
  });
  if (!exp) return res.status(404).json({ error: 'Not found' });
  res.json(exp);
});

experimentsRouter.put('/:id', async (req: AuthedRequest, res) => {
  const id = req.params.id;
  const before = await prisma.experiment.findUnique({ where: { id } });
  const { title, notes, protocolId, series } = req.body;
  const updated = await prisma.experiment.update({ where: { id }, data: { title, notes, protocolId: protocolId || null, series: series || null } });
  await audit('UPDATE', 'Experiment', id, before, updated, req.user?.id);
  res.json(updated);
});

experimentsRouter.delete('/:id', async (req: AuthedRequest, res) => {
  const id = req.params.id;
  const before = await prisma.experiment.findUnique({ where: { id } });
  await prisma.experiment.delete({ where: { id } });
  await audit('DELETE', 'Experiment', id, before, null, req.user?.id);
  res.json({ ok: true });
});
