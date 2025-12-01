# 09 – MVP & DEVELOPMENT PHASES

Break development into phases.

## Phase 1 – Core MVP

Features:
- Auth (signup/login).
- Create/join rooms.
- Paste YouTube-like links and play.
- Synced play/pause via WebSockets.
- Text chat in room.
- Minimal Discord-style UI layout.

Goal:
- Core “watch together” experience working.

## Phase 2 – Social & Voice

Features:
- Friends system.
- Activity status.
- Voice chat via WebRTC.
- Queue system (add/remove/reorder videos).
- Basic moderation in rooms (kick user).

## Phase 3 – Advanced Media & Internal Browser

Features:
- Local video P2P playback.
- Screen share (browser tab / window).
- Internal browser-like view for streaming services.
- Room themes (cinema, anime, neon).
- Polls & mini games.
- Subtitle support (upload + basic AI subtitles).

## Phase 4 – AI Movie Watch Assistant

Features:
- Mood selection UI.
- `/ai/recommendations` endpoint.
- Integration with external movie API.
- Basic rule-based + scoring based recommendations.
- “Add to queue” from AI suggestions.

## Phase 5 – Privacy, Security & Public Rooms

Features:
- Activity visibility controls.
- Session management (view/revoke devices).
- Public room directory.
- Reporting & moderation tools.
- Spatial audio (optional).
- Virtual theater mode (optional visual polish).

Each phase builds on the previous, ensuring you always have something functional and testable.