# 03 – BACKEND SPECIFICATION (API + SERVICES)

You are implementing the backend for the watch-party platform.

## Tech Stack

- Node.js with TypeScript.
- Framework: NestJS (preferred) or Express with a modular structure.
- API style: REST (optionally GraphQL in the future).
- Realtime: Socket.io (WebSocket).
- Cache: Redis.
- Database: PostgreSQL.

## Main Services / Modules

1. Auth Service
2. User & Profile Service
3. Rooms Service
4. Playback & Queue Service
5. Chat & Polls Service
6. AI Assistant Integration Service
7. Moderation & Reporting Service
8. Session & Presence Management

---

## Auth Service

- Endpoints:
  - `POST /auth/signup`
  - `POST /auth/login`
  - `POST /auth/logout`
  - `POST /auth/refresh`
- Features:
  - Password hashing (argon2 or bcrypt).
  - JWT access tokens + refresh tokens.
  - Optional OAuth (Google, etc.).
  - Store sessions (device, IP hash, created_at, last_active).

---

## User & Profile Service

- Endpoints:
  - `GET /users/me`
  - `PATCH /users/me`
  - `GET /users/:id`
  - `GET /users/me/friends`
  - `POST /users/me/friends/requests`
  - `PATCH /users/me/friends/requests/:id` (accept/reject)
  - `POST /users/me/block`
- Data:
  - username, avatar_url, bio.
  - status: online / offline / invisible.
  - privacy settings (activity visibility, DMs allowed, etc.).

---

## Rooms Service

- Endpoints:
  - `POST /rooms`
  - `GET /rooms/:id`
  - `GET /rooms` (filter: public/private, search)
  - `POST /rooms/:id/join`
  - `POST /rooms/:id/leave`
  - `PATCH /rooms/:id` (for host)
  - `DELETE /rooms/:id`
- Room fields:
  - id, name, description.
  - host_id.
  - is_public, password_hash (optional).
  - theme (cinema, anime, neon, etc.).
  - playback_mode (link/local/browser/screen-share).
- Permissions:
  - host-only playback control or shared control mode.
  - role: host, co-host, viewer.

---

## Playback & Queue Service

- Responsibilities:
  - Manage current video in each room.
  - Store playback state in Redis for quick updates.
  - Maintain a queue of upcoming videos.

- Endpoints:
  - `GET /rooms/:id/playback`
  - `POST /rooms/:id/playback/set` (host or allowed roles).
  - `POST /rooms/:id/queue`
  - `GET /rooms/:id/queue`
  - `PATCH /rooms/:id/queue/:queueItemId`
  - `DELETE /rooms/:id/queue/:queueItemId`

- Playback State Stored in Redis:
  - `room:{id}:playback`:
    - current_video_id
    - position (timestamp)
    - playing (bool)
    - last_update_time

- The actual sync events (play/pause/seek) use WebSockets.

---

## Chat & Polls Service

- Endpoints:
  - `GET /rooms/:id/messages` (with pagination).
  - `POST /rooms/:id/messages` (or via WebSocket).
- Fields:
  - message id, room_id, user_id, content, message_type (text/system/poll), created_at.

- Polls:
  - `POST /rooms/:id/polls`
  - `GET /rooms/:id/polls`
  - `POST /rooms/:id/polls/:pollId/vote`
- Poll structure:
  - poll: id, room_id, question, created_by.
  - poll_options: id, poll_id, text.
  - poll_votes: poll_id, option_id, user_id.

---

## AI Assistant Integration Service

- High-level:
  - Provides endpoints for movie/series recommendations based on mood, history, and preferences.
  - Talks to external movie data API (e.g., TMDB) and an internal similarity/ranking engine.

- Endpoints:
  - `POST /ai/recommendations`
    - Input:
      - user_id (optional if anonymous).
      - current_room_id (if in a group).
      - mood (string, e.g. "chill", "happy", "emotional", "thriller").
      - optional filters: language, genre, runtime range.
    - Output:
      - List of recommendations:
        - title
        - year
        - genres
        - summary
        - runtime
        - poster_url
        - where_to_watch (if available)
        - reason_for_suggestion (text).

- Store AI interactions (optional):
  - user_id, mood, recommendations given, chosen index, feedback rating (if user provides).

---

## Moderation & Reporting Service

- Endpoints:
  - `POST /reports`
  - `GET /admin/reports`
  - `PATCH /admin/reports/:id` (resolve, ban, mute).
- Report fields:
  - reported_by, target_type (user/message/room), target_id, reason, created_at, status.

- Integration with rooms:
  - Room host tools:
    - Kick user from room.
    - Ban user from room.
    - Toggle slow mode for chat.

---

## Session & Presence Management

- Use Redis to track online users and room membership.
- WebSocket connections reflect:
  - Which room user is in.
  - User’s presence state.

- API:
  - `GET /users/me/sessions` – list active sessions.
  - `DELETE /users/me/sessions/:id` – revoke session.

This backend will be paired with the realtime/WebRTC layer defined in `05_REALTIME_AND_WEBRTC.md`.