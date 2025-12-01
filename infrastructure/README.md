# Infrastructure

This directory contains infrastructure configuration files.

## Docker Compose

Run PostgreSQL and Redis locally:

```bash
docker-compose up -d
```

This will start:
- PostgreSQL on port 5432
- Redis on port 6379

## Environment Variables

Create `.env` files in `frontend/` and `backend/` directories with the following:

### Backend `.env`
```
DATABASE_URL=postgresql://moodflix:moodflix@localhost:5432/moodflix
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key-change-in-production
JWT_REFRESH_SECRET=your-refresh-secret-key-change-in-production
FRONTEND_URL=http://localhost:3000
PORT=4000
```

### Frontend `.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_WS_URL=ws://localhost:4000
```

