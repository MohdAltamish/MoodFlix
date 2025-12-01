# 08 – INFRASTRUCTURE & DEVOPS SPEC

Define how to deploy and run the app.

## Components

- Frontend (Next.js app).
- Backend API (Node.js).
- WebSocket/Realtime server (can be part of backend).
- Database (PostgreSQL).
- Cache (Redis).
- Optional SFU / media server for WebRTC.
- Object storage (for avatars, static assets).

## Hosting Suggestions

- Frontend:
  - Vercel, Netlify, or similar.
- Backend:
  - AWS EC2, Render, Railway, or similar.
- Postgres:
  - RDS, Supabase, Neon, or managed Postgres.
- Redis:
  - Upstash, Redis Cloud, or managed Redis.

## CI/CD

- Use GitHub Actions or similar:
  - On push to main:
    - Run tests.
    - Build frontend + backend.
    - Deploy to staging or production.

## Monitoring

- Capture logs from backend:
  - Centralized logging solution (e.g., ELK stack, Loki).
- Uptime monitoring for key services.

## Environment Configuration

- Use `.env` files for:
  - Database URL.
  - Redis URL.
  - JWT secrets.
  - External API keys (e.g., TMDB).
- Never hardcode secrets in code.

## Scaling

- Scale frontend via static hosting/CDN.
- Scale backend and WebSocket layer horizontally:
  - Use Redis pub/sub or Socket.io adapter for multi-instance.
- Media server (if used) may need dedicated instances for SFU.