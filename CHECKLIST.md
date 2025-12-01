# MoodFlix Readiness Checklist

## ✅ Project Structure
- [x] Monorepo workspace configured
- [x] Frontend (Next.js) structure created
- [x] Backend (NestJS) structure created
- [x] Shared types package created
- [x] Infrastructure configs (Docker Compose) ready

## ⚠️ Before Running - Required Setup

### 1. Install Dependencies
```bash
# From root directory
npm install

# Or install in each workspace
npm install --workspace=frontend
npm install --workspace=backend
```

### 2. Environment Variables

**Backend** - Create `backend/.env`:
```env
DATABASE_URL=postgresql://moodflix:moodflix@localhost:5432/moodflix
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production
FRONTEND_URL=http://localhost:3000
PORT=4000
NODE_ENV=development
```

**Frontend** - Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_WS_URL=ws://localhost:4000
```

### 3. Start Infrastructure Services

**Option A: Docker Compose (Recommended)**
```bash
cd infrastructure
docker-compose up -d
```

**Option B: Local Services**
- PostgreSQL running on port 5432
- Redis running on port 6379

### 4. Database Setup

The backend uses TypeORM with `synchronize: true` in development, so the database schema will be created automatically on first run.

**Verify database connection:**
- Check that PostgreSQL is accessible
- Database will be created automatically if it doesn't exist (if user has permissions)

## 🚀 Running the App

### Start Development Servers

**Option 1: From root (if concurrently is installed)**
```bash
npm run dev:frontend  # Terminal 1
npm run dev:backend   # Terminal 2
```

**Option 2: Separately**
```bash
# Terminal 1 - Frontend
cd frontend
npm run dev

# Terminal 2 - Backend
cd backend
npm run start:dev
```

### Verify Everything Works

1. **Backend Health Check:**
   - Visit: http://localhost:4000/health
   - Should return: `{"status":"ok","timestamp":"..."}`

2. **Frontend:**
   - Visit: http://localhost:3000
   - Should show landing page

3. **Test Signup:**
   - Visit: http://localhost:3000/auth/signup
   - Create an account
   - Should redirect to login

4. **Test Login:**
   - Visit: http://localhost:3000/auth/login
   - Login with created account
   - Should redirect to `/app`

## 📋 Current Status

### ✅ Completed
- Project structure and configuration
- Authentication module (signup/login)
- User management
- Room management (create/join/leave)
- Database entities
- WebSocket gateway structure
- Basic UI layout (Discord-style)
- API client setup

### ⏳ Partially Implemented
- Playback sync (structure ready, needs video player integration)
- Chat (backend ready, needs frontend integration)
- Realtime events (gateway ready, needs frontend socket connection)

### ❌ Not Yet Implemented
- Video player component
- Real-time chat UI
- Queue management UI
- AI recommendations (placeholder only)
- WebRTC for voice/video
- Local file playback
- Internal browser view

## 🔧 Known Issues / TODOs

1. **Redis Type Import** - Fixed ✅
2. **Environment Variables** - Need to be created manually
3. **Dependencies** - Need to be installed
4. **Database** - Needs to be running

## 📝 Next Steps (Phase 1 MVP)

1. ✅ Install dependencies
2. ✅ Set up environment variables
3. ✅ Start infrastructure (PostgreSQL + Redis)
4. ⏳ Test authentication flow
5. ⏳ Implement video player component
6. ⏳ Connect WebSocket for real-time sync
7. ⏳ Implement chat UI
8. ⏳ Add queue management

## 🐛 Troubleshooting

### Backend won't start
- Check PostgreSQL is running: `pg_isready`
- Check Redis is running: `redis-cli ping`
- Verify `.env` file exists in `backend/` directory
- Check port 4000 is not in use

### Frontend won't start
- Check Node.js version (18+)
- Verify `.env.local` file exists in `frontend/` directory
- Check port 3000 is not in use
- Try deleting `.next` folder and rebuilding

### Database connection errors
- Verify DATABASE_URL in `backend/.env`
- Check PostgreSQL is accessible
- Ensure database user has CREATE DATABASE permissions

### Redis connection errors
- Verify REDIS_URL in `backend/.env`
- Check Redis is running
- Test connection: `redis-cli -u redis://localhost:6379 ping`

