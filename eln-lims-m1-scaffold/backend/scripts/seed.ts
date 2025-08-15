import 'dotenv/config';
import { prisma } from '../src/db.js';
import bcrypt from 'bcryptjs';

async function main() {
  // Users
  const adminPass = await bcrypt.hash('admin123', 10);
  const scientistPass = await bcrypt.hash('lab123', 10);
  const [admin, scientist] = await Promise.all([
    prisma.user.upsert({ where: { email: 'admin@example.com' }, update: {}, create: { email: 'admin@example.com', passwordHash: adminPass, role: 'ADMIN' } }),
    prisma.user.upsert({ where: { email: 'scientist@example.com' }, update: {}, create: { email: 'scientist@example.com', passwordHash: scientistPass, role: 'SCIENTIST' } })
  ]);

  // Project
  const project = await prisma.project.create({ data: { name: 'MVP Validation', description: 'Initial experiments for ELN/LIMS MVP' } });

  // Samples
  const s1 = await prisma.sample.create({ data: { code: 'SMP-0001', metadata: { temp: '4C', storage: 'Fridge A' } } });
  const s2 = await prisma.sample.create({ data: { code: 'SMP-0002', metadata: { temp: 'RT', storage: 'Bench' } } });

  // Protocol
  const proto = await prisma.protocol.create({ data: { name: 'Cell Viability', version: 'v1.0', content: 'Seed cells, treat, readout.' } });

  // Experiment with series
  const exp = await prisma.experiment.create({
    data: {
      title: 'Test Experiment 1',
      notes: 'Testing inline preview and chart.',
      projectId: project.id,
      protocolId: proto.id,
      createdById: scientist.id,
      series: { labels: ['t0','t1','t2','t3'], values: [0, 2, 5, 9] },
      samples: { create: [{ sampleId: s1.id }, { sampleId: s2.id }] }
    }
  });

  console.log('Seed complete', { admin: admin.email, scientist: scientist.email, project: project.name, experiment: exp.title });
}

main().finally(() => prisma.$disconnect());
