import { Router } from 'express';
import { requireAuth, AuthedRequest } from '../middleware/auth.js';
import { prisma } from '../db.js';
import { s3 } from '../utils/s3.js';
import { PutObjectCommand } from '@aws-sdk/client-s3';

export const uploadsRouter = Router();
uploadsRouter.use(requireAuth);

uploadsRouter.post('/direct', async (req: AuthedRequest, res) => {
  const { experimentId, filename, contentType, dataBase64 } = req.body;
  if (!experimentId || !filename || !dataBase64) return res.status(400).json({ error: 'Missing fields' });
  const bucket = process.env.S3_BUCKET || 'eln-lims-attachments';
  const key = `${experimentId}/${Date.now()}_${filename}`;
  const buffer = Buffer.from(dataBase64, 'base64');
  await s3.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: buffer, ContentType: contentType || 'application/octet-stream' }));
  const att = await prisma.attachment.create({ data: { experimentId, key, filename, contentType: contentType || null, size: buffer.length } });
  res.json({ attachment: att, key });
});
