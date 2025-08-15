import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const endpoint = process.env.S3_ENDPOINT;
const forcePathStyle = String(process.env.S3_FORCE_PATH_STYLE || 'false') === 'true';

export const s3 = new S3Client({
  region: process.env.S3_REGION || 'us-east-1',
  endpoint: endpoint || undefined,
  forcePathStyle,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY || '',
    secretAccessKey: process.env.S3_SECRET_KEY || '',
  },
});
