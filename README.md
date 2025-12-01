# MoodFlix - Social Watch Party Platform

A web-based social watch-party platform where users can watch videos together with friends in real-time, featuring synced playback, integrated voice/video chat, and an AI movie recommendation assistant.

## Project Structure

```
MoodFlix/
├── frontend/          # Next.js frontend application
├── backend/           # NestJS backend API
├── shared/            # Shared TypeScript types and utilities
├── infrastructure/    # Infrastructure and deployment configs
└── docs/              # Project specifications
```

## Tech Stack

- **Frontend**: Next.js (App Router) + React + TypeScript + Tailwind CSS
- **Backend**: NestJS + TypeScript + PostgreSQL + Redis
- **Realtime**: Socket.io + WebRTC
- **Database**: PostgreSQL
- **Cache**: Redis

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL 14+
- Redis 6+

### Installation

1. Install root dependencies:
```bash
npm install
```

2. Install frontend dependencies:
```bash
cd frontend && npm install
```

3. Install backend dependencies:
```bash
cd backend && npm install
```

4. Set up environment variables:
   - Copy `.env.example` files in `frontend/` and `backend/`
   - Configure database, Redis, and API keys

5. Run database migrations:
```bash
cd backend && npm run migration:run
```

6. Start development servers:
```bash
npm run dev
```

This will start:
- Frontend on http://localhost:3000
- Backend API on http://localhost:4000

## Development Phases

See `docs/09_MVP_AND_PHASES.md` for detailed development roadmap.

### Phase 1 - Core MVP (Current)
- Auth (signup/login)
- Create/join rooms
- YouTube link playback
- Synced play/pause
- Text chat
- Minimal Discord-style UI

## Documentation

All project specifications are in the `docs/` directory:
- `01_PRODUCT_SPEC.md` - Product overview and features
- `02_FRONTEND_SPEC.md` - Frontend architecture
- `03_BACKEND_SPEC.md` - Backend architecture
- `04_DATABASE_SCHEMA.md` - Database schema
- `05_REALTIME_AND_WEBRTC.md` - Realtime communication
- `06_AI_MOVIE_ASSISTANT_SPEC.md` - AI assistant features
- `07_SECURITY_AND_PRIVACY.md` - Security requirements
- `08_INFRA_AND_DEVOPS.md` - Infrastructure setup
- `09_MVP_AND_PHASES.md` - Development phases

## License

Private project - All rights reserved

