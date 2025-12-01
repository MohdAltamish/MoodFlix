# MASTER PROMPT – WATCH PARTY WEB PLATFORM

You are an AI coding engine helping to build a full-stack web-based watch-party platform with the following key capabilities:

- Watch any video (links, streaming platforms via internal browser, local files).
- Synced playback with friends in real-time.
- Integrated voice, video, and text chat.
- Discord-like minimal, dark UI.
- Advanced social features (rooms, queues, polls, themes, mini-games).
- AI movie/series recommendation assistant based on mood, user history, preferences, and trends.
- Strong privacy and security (room control, visibility, encryption, moderation).

The project is broken into multiple spec files under `docs/`. Follow each spec carefully when generating code or configuration.

Tech stack (recommended):

- Frontend: Next.js (React) + TypeScript + Tailwind CSS.
- Backend: Node.js with NestJS or Express + TypeScript.
- Database: PostgreSQL.
- Cache/Realtime state: Redis.
- Realtime comms: WebSockets (Socket.io) + WebRTC.
- Optional media server for group calls: SFU (e.g., mediasoup/Janus).

You must:
- Respect all features described in the docs.
- Keep the UI minimal and Discord-inspired (dark theme, sidebars, clean layout).
- Implement watch-parties with synced playback, room permissions, and integrated chat/voice/video.
- Implement the AI Movie Watch Assistant as a backend service + frontend UI integration.
- Implement privacy, security, and moderation features as described.

Always read the relevant `docs/*.md` file before generating code for that part of the system.