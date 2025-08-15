# ELN/LIMS MVP — M1 Scaffold

This repository provides a minimal, production-minded scaffold to implement M1:
- Authentication and roles
- Database schema and seed
- CRUD for projects and experiments (with pagination and filtering)
- Attachments to S3-compatible storage and inline preview
- Minimal dashboard with recent items
- Audit trail API and entity views
- Basic chart preview for simple numeric series

## Quick Start (Local)

Prereqs: Docker, Node 18+

```bash
# 1) Start infra (Postgres + MinIO)
docker compose up -d

# 2) Backend
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev  # http://localhost:4000

# 3) Frontend
cd ../frontend
cp .env.example .env
npm install
npm run dev  # http://localhost:5173
```

Credentials (seed):
- admin@example.com / admin123 (role: ADMIN)
- scientist@example.com / lab123 (role: SCIENTIST)

## Deploy (Outline)

- DB: Amazon RDS Postgres (t4g.micro to start)
- Files: Amazon S3 with lifecycle policy
- API: small EC2 or ECS Fargate
- Frontend: AWS Amplify or S3+CloudFront
- Monitoring: CloudWatch alarms; daily RDS snapshots
