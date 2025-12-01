# 01 – PRODUCT SPECIFICATION

## Product Summary

Build a **web-based social watch-party platform** where users can:

- Watch any content (video links, streaming services via internal browser, local video files).
- Watch together with friends in **perfectly synced playback**.
- Talk via **video call (FaceTime-like), voice, and text chat** during the movie.
- Use a **Discord-like minimal UI/UX** with dark theme and sidebars.
- Use an **AI Movie Watch Assistant** that suggests movies/series based on mood and preferences.
- Enjoy advanced features like themes, queues, polls, spatial audio, and virtual theater mode.
- Have strong privacy and security controls.

## Core Features (Must Implement)

1. **Universal Content Support**
   - Paste video links from platforms like YouTube, Netflix, Prime Video, etc.
   - Support watching via:
     - Direct embedded players where possible (e.g., YouTube embed).
     - An **internal browser view** that plays streaming services **inside** the app.
     - Host screen-share of the internal browser tab if needed.

2. **Built-in Internal Browser Mode**
   - An in-app “browser” area inside the web app UI:
     - Loads streaming websites in an embedded frame or browser-like component.
     - Content being played in this internal browser can be cast or screen-shared to other room participants.
   - This is used especially for Netflix/Prime/etc. (no DRM bypass—just normal screen sharing/tab capture).

3. **Local Video Playback**
   - User can select a video file stored on their local device.
   - Video is streamed to all room participants via:
     - WebRTC P2P streaming (preferred).
     - Or a temporary relay server (no permanent storage).
   - Playback is synced across all viewers.

4. **Real-Time Watch Parties**
   - Users create “rooms” where friends join to watch together.
   - Playback state (play/pause/seek/change video) is synchronized.
   - Host can configure:
     - Who can control playback.
     - Who can invite others.

5. **Integrated Communication**
   - Text chat in a right-hand sidebar.
   - Voice chat (WebRTC).
   - Video chat (FaceTime-style tiles above/below video).
   - Emoji reactions and quick scene-based reactions (e.g., 😂, 😱, 🥺).

6. **Shared Controls**
   - Host can enable:
     - Host-only playback control.
     - Shared playback controls (any participant can play/pause/seek).
   - All control events are sent via WebSockets to keep everyone in sync.

7. **Minimal Discord-style UI**
   - Dark, modern design.
   - Left sidebar for:
     - Servers/groups
     - Rooms
     - Friends list
   - Middle area primarily for video and room content.
   - Right sidebar for chat, polls, participants list, reactions, AI suggestions.

## Advanced & Social Features

8. **AI Scene-Reaction Suggestions**
   - For supported content, detect intense/funny/sad scenes (basic version can use manual triggers or time markers).
   - Show quick reaction buttons like:
     - “🔥 That was epic”
     - “😂 Too funny”
     - “💀 I’m dead”
   - Reactions appear in chat or overlay.

9. **Themed Watch Rooms**
   - Themes like:
     - Cinema mode
     - Anime mode
     - Neon/dark-tech mode
   - Themes affect:
     - Backgrounds
     - Accent colors
     - Room banner and chat styling.

10. **Activity Status**
    - Show what friends are currently watching:
      - “Watching: Interstellar in Room #space-nerds (3 people)”
    - Users can disable this via privacy settings.

11. **Subtitle Features**
    - Allow attaching external subtitle files (e.g., .srt).
    - For local video:
      - Option to generate AI subtitles.
    - Subtitles are synced across all viewers.

12. **Shared Queue / Playlist**
    - Participants can add videos to the room queue.
    - Queue shows:
      - Video title
      - Thumbnail
      - Who added it
    - Supports reordering and removal (based on permissions).

13. **Movie Polls**
    - Users can create polls inside a room, e.g.:
      - “What should we watch next?”
    - Poll options: movie titles or links.
    - Live vote counts in the sidebar.

14. **Private & Public Rooms**
    - Private rooms:
      - Invite-only or password-protected.
    - Public rooms:
      - Can be discovered in a “Public Rooms” listing.
      - Can join to watch with strangers (with moderation tools).

15. **Mini Games & Interactions**
    - Simple sidebar mini-features:
      - Trivia about the current movie.
      - Emoji reaction streaks.
      - Small quizzes.

16. **Spatial Audio Mode**
    - For voice chat:
      - Represent users as avatars in a circle or grid.
      - Use spatial audio so voices feel directional.

17. **Virtual Theater Mode**
    - Optional view:
      - Video appears on a “virtual cinema screen”.
      - Friends’ avatars shown as seats in a theater or couch layout.

## AI Movie Watch Assistant (High-Level)

- Gives movie/series suggestions based on:
  - User’s mood.
  - User preferences (genre, length, language).
  - Viewing history.
  - Group mood (if in a room).
  - General popularity/trends.
- Output includes:
  - Title, summary, genres, duration.
  - Platform availability when possible.
  - “Why suggested” explanation.
- Appears:
  - As a sidebar or overlay.
  - As part of the home page (“What to watch tonight?”).

## Privacy & Security (High-Level)

- End-to-end encrypted WebRTC voice/video where possible.
- HTTPS for all traffic.
- Room-level control:
  - Passwords, invites, roles.
- Data minimization:
  - Store only what’s needed for functionality.
- No raw streaming service credentials are stored.
- Reporting and blocking functionality.
- User presence controls:
  - Online / offline / invisible.
- Session management:
  - See and revoke active sessions/devices.

All subsequent spec files break this down into frontend, backend, database, realtime, AI assistant, security, and infra details.