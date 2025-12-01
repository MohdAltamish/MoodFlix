# MoodFlix Setup Guide

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+
- Redis 6+
- Docker (optional, for local database setup)

## Quick Start

### 1. Install Dependencies

From the root directory:

```bash
npm install
cd frontend && npm install
cd ../backend && npm install
cd ../shared && npm install
```

### 2. Set Up Infrastructure

#### Option A: Using Docker Compose (Recommended)

```bash
cd infrastructure
docker-compose up -d
```

This will start PostgreSQL and Redis containers.

#### Option B: Local Installation

Make sure PostgreSQL and Redis are running locally.

### 3. Configure Environment Variables

#### Backend Environment

Create `backend/.env`:

```env
DATABASE_URL=postgresql://moodflix:moodflix@localhost:5432/moodflix
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this
FRONTEND_URL=http://localhost:3000
PORT=4000
NODE_ENV=development
```

#### Frontend Environment

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_WS_URL=ws://localhost:4000
```

### 4. Initialize Database

The backend uses TypeORM with `synchronize: true` in development, so the database schema will be created automatically on first run.

For production, you should use migrations:

```bash
cd backend
npm run migration:generate -- -n InitialMigration
npm run migration:run
```

### 5. Start Development Servers

From the root directory:

```bash
npm run dev
```

This will start:
- Frontend on http://localhost:3000
- Backend API on http://localhost:4000

Or start them separately:

```bash
# Terminal 1 - Frontend
cd frontend && npm run dev

# Terminal 2 - Backend
cd backend && npm run start:dev
```

## Project Structure

```
MoodFlix/
├── frontend/          # Next.js frontend
│   ├── src/
│   │   ├── app/       # Next.js App Router pages
│   │   ├── components/ # React components
│   │   ├── lib/       # Utilities and API client
│   │   └── types/      # TypeScript types
│   └── package.json
├── backend/           # NestJS backend
│   ├── src/
│   │   ├── modules/   # Feature modules (auth, rooms, etc.)
│   │   ├── main.ts    # Application entry point
│   │   └── app.module.ts
│   └── package.json
├── shared/             # Shared TypeScript types
│   └── src/
│       └── types/
├── infrastructure/     # Docker compose and infra configs
└── docs/               # Project specifications
```

## Development Workflow

1. **Make changes** to frontend or backend code
2. **Hot reload** is enabled - changes will reflect automatically
3. **Database changes** - TypeORM will sync schema in development
4. **Test API** - Use http://localhost:4000/health to verify backend is running

## Next Steps

1. Create your first user account via `/auth/signup`
2. Create a room via `/rooms` endpoint
3. Start implementing Phase 1 MVP features (see `docs/09_MVP_AND_PHASES.md`)

## Troubleshooting

### Database Connection Issues

- Verify PostgreSQL is running: `pg_isready`
- Check DATABASE_URL in `backend/.env`
- Ensure database exists: `createdb moodflix` (if not using Docker)

### Redis Connection Issues

- Verify Redis is running: `redis-cli ping`
- Check REDIS_URL in `backend/.env`

### Port Already in Use

- Change PORT in `backend/.env` or frontend port in `frontend/package.json`

## Production Deployment

See `docs/08_INFRA_AND_DEVOPS.md` for production deployment guidelines.

