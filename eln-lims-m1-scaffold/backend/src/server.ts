import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth.js';
import { projectsRouter } from './routes/projects.js';
import { experimentsRouter } from './routes/experiments.js';
import { uploadsRouter } from './routes/uploads.js';
import { auditRouter } from './routes/audit.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/auth', authRouter);
app.use('/projects', projectsRouter);
app.use('/experiments', experimentsRouter);
app.use('/uploads', uploadsRouter);
app.use('/audit', auditRouter);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API listening on :${port}`));
