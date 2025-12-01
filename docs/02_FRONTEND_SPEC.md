# 02 – FRONTEND SPECIFICATION (NEXT.JS + REACT)

You are implementing the frontend for the watch-party platform.

## Tech Stack

- Framework: Next.js (App Router preferred) with React and TypeScript.
- Styling: Tailwind CSS.
- State management:
  - React Query (server state) + Zustand or Redux Toolkit (client state).
- Realtime:
  - Socket.io client for WebSocket communication.
- WebRTC:
  - Native WebRTC APIs for voice/video/screen-share.

## Layout & Pages

### Overall Layout

- **Global layout:**
  - Dark theme by default.
  - Three main columns:
    1. **Left Sidebar** – servers/groups, list of rooms, friends.
    2. **Center Area** – active room content (video, theater, internal browser).
    3. **Right Sidebar** – chat, participants, polls, AI suggestions.

### Pages/Routes

1. `/` – Landing / Home
   - Short explanation of the platform.
   - Login/signup CTAs.
   - If logged in:
     - “Continue watching”
     - Quick join last room
     - Suggestions from AI Assistant (basic).

2. `/auth/login`
3. `/auth/signup`

4. `/app`
   - Main authenticated shell.
   - Contains:
     - Left sidebar (rooms/friends).
     - Nested routes for rooms and profile.

5. `/app/rooms/:roomId`
   - Main watch party interface:
     - Center:
       - Video player or screen-share/internal browser view.
     - Right sidebar:
       - Chat pane.
       - Polls & queue tabs.
       - AI Assistant tab (optional).

6. `/app/profile`
   - User profile page.
   - Settings, avatar, bio, preferences, mood presets.

7. `/app/settings`
   - Privacy settings.
   - Notification preferences.
   - Session management.

8. `/app/public-rooms`
   - List of public rooms user can join.
   - Preview: current movie, number of participants, room theme.

## Key UI Components

### Core Components

- `<AppLayout />`
  - Wraps the left sidebar, main content, right sidebar.

- `<SidebarLeft />`
  - Sections:
    - Brand/logo.
    - Rooms list.
    - Friends list.
    - “Create Room” button.

- `<RoomCard />`
  - Shows a room with:
    - Room name.
    - Theme.
    - Number of participants.
    - Status (watching/live).

- `<VideoArea />`
  - Main video container.
  - Supports modes:
    - Player mode for direct video.
    - Theater mode.
    - Virtual cinema mode.
    - Screen-share mode.
    - Internal browser view.

- `<VideoPlayer />`
  - Wrapper around HTML5 video/iframe players.
  - Receives:
    - `videoType` (link/local).
    - Source URL or media stream.
    - Subtitles source.
  - Emits events:
    - `onPlay`, `onPause`, `onSeek`, `onReady`.

- `<InternalBrowserView />`
  - UI that mimics a simple browser:
    - Address bar (for streaming URLs).
    - Embedded frame or screen-share preview.

- `<QueuePanel />`
  - Shows queue of upcoming videos.
  - Drag & drop to reorder.
  - Shows who added each video.

- `<ChatPanel />`
  - Real-time chat.
  - Supports:
    - Text messages.
    - Emoji reactions.
    - System messages (e.g., user joined).
    - Poll entries.

- `<PollsPanel />`
  - Create/view polls.
  - Show voting results in real time.

- `<ParticipantsPanel />`
  - List of users in room.
  - Roles (host, co-host, viewer).
  - Mute/ban controls for host.

- `<VoiceVideoPanel />`
  - Grid or strip of video tiles.
  - Each tile can show:
    - Avatar or webcam stream.
    - Mute indicators.
  - Spatial layout toggle.

- `<RoomThemeSelector />`
  - Choose room theme.
  - Immediately updates styling.

- `<AIWatchAssistantPanel />`
  - UI for AI movie assistant:
    - Mood selection (chips/tags).
    - Search input (“recommend a sci-fi thriller”).
    - Recommendations as cards.
    - “Add to queue” buttons.

### Frontend Flows

#### Creating a Room

1. User clicks “Create Room”.
2. Modal:
   - Room name.
   - Public/private.
   - Password (optional).
   - Default theme.
   - Default permissions (host-only/anyone can control playback).
3. Frontend calls backend API to create room.
4. User is redirected to `/app/rooms/:roomId`.

#### Joining a Room

- Public: click and join.
- Private:
  - If password-protected, show password prompt.
  - If invite-only, use invite link.

#### Adding Content

1. Paste URL → call backend to validate and store video entry.
2. Select local file:
   - Initiate local file streaming via WebRTC or upload relay if needed.
3. Pick from AI Assistant recommendation → add to queue with one click.

#### Playback Sync

- Video player listens to WebSocket events:
  - `play`, `pause`, `seek`, `change_video`, `sync_state`.
- UI should:
  - Avoid jitter.
  - Only trigger local play/pause when event is from host or allowed user.

## Styling & UX

- Dark theme by default (cool, modern, minimal).
- Emphasis on:
  - Clarity: video front and center.
  - Low clutter sidebars.
- Micro-interactions:
  - Hover animations.
  - Smooth transitions between themes.

The frontend should be structured to easily integrate with:
- Backend REST endpoints.
- WebSocket events for real-time.
- WebRTC media streams for voice/video.