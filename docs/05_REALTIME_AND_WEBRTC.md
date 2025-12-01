# 05 – REALTIME & WEBRTC LAYER

You are responsible for implementing:

- WebSocket/Socket.io real-time layer.
- WebRTC signaling server for voice/video/screen-share.
- Playback sync via events.

## WebSocket (Socket.io) Overview

Use Socket.io namespaces/rooms:

- Global namespace for:
  - Basic presence.
- Room namespace (e.g. `/room`) where each roomId has its own Socket.io room.

### Events (Client ↔ Server)

#### Connection

- `connect`
- `disconnect`

#### Room Events

- `room:join` – payload: { roomId }
- `room:leave` – payload: { roomId }
- `room:user_joined`
- `room:user_left`
- `room:state` – send current room state (playback, queue, participants).

#### Playback Events

- `playback:play` – host/allowed user triggers play.
- `playback:pause`
- `playback:seek` – payload: { position }
- `playback:change_video` – payload: { videoId }
- `playback:sync` – server can periodically emit canonical time state.

All playback events should be validated by backend:
- Check if user has permission to control playback.

#### Chat Events

- `chat:message` (client → server)
- `chat:new_message` (server → all clients)
- `chat:typing` (optional)

#### Queue Events

- `queue:add`
- `queue:remove`
- `queue:reorder`
- `queue:update` (server → clients)

#### Poll Events

- `poll:create`
- `poll:vote`
- `poll:update` (server → clients)

#### Reaction / Scene Events

- `reaction:add`
- `reaction:update_count`

---

## WebRTC Signaling

Use Socket.io for signaling.

Events:

- `webrtc:offer` – payload: { toUserId, sdp }
- `webrtc:answer` – payload: { toUserId, sdp }
- `webrtc:ice_candidate` – payload: { toUserId, candidate }

Media types:

- Voice.
- Webcam video.
- Screen share (for internal browser/specific tab).

Flow:

1. User joins room and opts into voice/video.
2. Server uses signaling to connect peers or to connect to SFU.
3. WebRTC handles encryption of voice/video streams.

For larger groups:
- Integrate an SFU (e.g., mediasoup) and have clients send streams to SFU, which forwards to others.

---

## Playback Sync Logic

- Canonical playback state stored in Redis (`room:{id}:playback`).
- Host actions update the state and broadcast.
- Clients adjust playback:
  - On `playback:sync`, if drift > a certain threshold (e.g., 300–500ms), seek to server timestamp.

---

## Internal Browser / Screen Share

To support streaming services:

- Internal browser mode:
  - Use a browser-like view in frontend.
  - Use screen share (WebRTC) of that specific tab or window.
- Signaling and connection managed by the same WebRTC logic.

Do not attempt to bypass DRM; treat it as user-controlled screen-sharing.

---

## Spatial Audio (Optional Advanced)

- If using SFU or custom WebRTC data channels, transmit positional metadata.
- Each client uses Web Audio API to apply spatialization to incoming audio streams based on avatar positions.

This layer must integrate tightly with:

- Frontend UI (event handlers).
- Backend permissions (who can control what).
- Database/Redis for state.