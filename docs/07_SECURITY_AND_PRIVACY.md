# 07 – SECURITY & PRIVACY SPEC

You are responsible for implementing the security, privacy, and moderation aspects.

## Communication Security

- All HTTP and WebSocket traffic over HTTPS/WSS.
- WebRTC media streams use SRTP (default in WebRTC).

## Authentication

- Password-based login:
  - Hash passwords with argon2 or bcrypt.
- JWT access token + refresh token scheme.
- Store refresh tokens securely (e.g., HttpOnly cookies or secure storage on client).

## Authorization & Access Control

- Room-level access:
  - Private rooms:
    - Invite-only or password-protected.
  - Public rooms:
    - Open to join, but host has moderation tools.

- Role-based permissions:
  - host:
    - Full control (playback, kicking, banning, changing theme).
  - cohost:
    - Shared control (configurable).
  - viewer:
    - Limited control unless host enables shared controls.

- Playback control:
  - Verify on backend that user issuing `play/pause/seek` has permission.

## Data Minimization

- Do **not** store:
  - Streaming platform passwords (Netflix, Prime video, etc.).
- Store only:
  - Basic user identity (email, username).
  - Room and chat data needed for functionality.
  - Minimal logs for debugging and moderation.

## Local Video & Screen Share

- If using P2P:
  - No permanent storage of user local files on the server.
- If using a relay:
  - Only temporary in-memory or short-lived buffer, not saved to disk.
- Screen-share:
  - User explicitly chooses what to share (via browser screen-share UI).

## Privacy Controls

- User settings:
  - Show/hide activity status (what they’re watching).
  - Online/offline/invisible modes.
- Room privacy:
  - Public, private, password-protected.
- Blocking:
  - Users can block others; they won’t receive DMs or see messages from blocked users (in supported contexts).
- Reporting:
  - Easy way to report abuse.

## Logging & Session Management

- `sessions` table for logged-in sessions.
- Endpoint to list and revoke sessions.
- Show devices and approximate locations (city/country if needed, but not exact IP to UI).

## Moderation

- For public rooms:
  - Host tools:
    - Kick user.
    - Ban user.
    - Mute user.
    - Enable slow-mode in chat.
- Admin tools:
  - View reports.
  - Ban users globally.
  - Remove abusive rooms/messages.

## Encryption at Rest

- Use database encryption or at least:
  - Encrypt sensitive columns (e.g., refresh tokens, reset tokens) if stored.