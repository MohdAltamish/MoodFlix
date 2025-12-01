# MoodFlix Project Structure

## Overview

This is a monorepo containing the full-stack MoodFlix watch-party platform.

## Directory Structure

```
MoodFlix/
├── frontend/                    # Next.js frontend application
│   ├── src/
│   │   ├── app/                 # Next.js App Router
│   │   │   ├── auth/            # Authentication pages
│   │   │   │   ├── login/
│   │   │   │   └── signup/
│   │   │   ├── app/             # Main app shell
│   │   │   │   ├── rooms/       # Room pages
│   │   │   │   └── layout.tsx   # App layout wrapper
│   │   │   ├── layout.tsx       # Root layout
│   │   │   ├── page.tsx         # Landing page
│   │   │   └── globals.css      # Global styles
│   │   ├── components/          # React components
│   │   │   └── layout/          # Layout components
│   │   │       ├── AppLayout.tsx
│   │   │       ├── SidebarLeft.tsx
│   │   │       └── SidebarRight.tsx
│   │   ├── lib/                 # Utilities
│   │   │   └── api.ts           # API client
│   │   └── types/               # TypeScript types
│   │       └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   └── tailwind.config.ts
│
├── backend/                     # NestJS backend API
│   ├── src/
│   │   ├── modules/             # Feature modules
│   │   │   ├── auth/            # Authentication
│   │   │   │   ├── auth.module.ts
│   │   │   │   ├── auth.controller.ts
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── dto/         # Data Transfer Objects
│   │   │   │   ├── guards/      # Auth guards
│   │   │   │   └── strategies/  # Passport strategies
│   │   │   ├── users/           # User management
│   │   │   │   ├── users.module.ts
│   │   │   │   ├── users.controller.ts
│   │   │   │   ├── users.service.ts
│   │   │   │   └── entities/
│   │   │   │       └── user.entity.ts
│   │   │   ├── rooms/           # Room management
│   │   │   │   ├── rooms.module.ts
│   │   │   │   ├── rooms.controller.ts
│   │   │   │   ├── rooms.service.ts
│   │   │   │   ├── dto/
│   │   │   │   └── entities/
│   │   │   │       ├── room.entity.ts
│   │   │   │       └── room-member.entity.ts
│   │   │   ├── playback/        # Playback sync
│   │   │   │   ├── playback.module.ts
│   │   │   │   ├── playback.controller.ts
│   │   │   │   └── playback.service.ts
│   │   │   ├── chat/            # Chat messages
│   │   │   │   ├── chat.module.ts
│   │   │   │   ├── chat.controller.ts
│   │   │   │   ├── chat.service.ts
│   │   │   │   └── entities/
│   │   │   │       └── chat-message.entity.ts
│   │   │   ├── ai/              # AI recommendations
│   │   │   │   ├── ai.module.ts
│   │   │   │   ├── ai.controller.ts
│   │   │   │   └── ai.service.ts
│   │   │   └── realtime/        # WebSocket/Realtime
│   │   │       ├── realtime.module.ts
│   │   │       ├── realtime.gateway.ts
│   │   │       └── realtime.service.ts
│   │   ├── app.module.ts        # Root module
│   │   ├── app.controller.ts
│   │   ├── app.service.ts
│   │   └── main.ts              # Application entry
│   ├── package.json
│   ├── tsconfig.json
│   └── nest-cli.json
│
├── shared/                      # Shared TypeScript types
│   ├── src/
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── infrastructure/              # Infrastructure configs
│   ├── docker-compose.yml       # Local dev database setup
│   └── README.md
│
├── docs/                        # Project specifications
│   ├── 01_PRODUCT_SPEC.md
│   ├── 02_FRONTEND_SPEC.md
│   ├── 03_BACKEND_SPEC.md
│   ├── 04_DATABASE_SCHEMA.md
│   ├── 05_REALTIME_AND_WEBRTC.md
│   ├── 06_AI_MOVIE_ASSISTANT_SPEC.md
│   ├── 07_SECURITY_AND_PRIVACY.md
│   ├── 08_INFRA_AND_DEVOPS.md
│   └── 09_MVP_AND_PHASES.md
│
├── README.md                    # Main README
├── SETUP.md                     # Setup instructions
├── PROJECT_STRUCTURE.md         # This file
├── package.json                 # Root workspace config
└── .gitignore
```

## Key Technologies

### Frontend
- **Next.js 14** (App Router) - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Socket.io Client** - WebSocket communication
- **React Query** - Server state management
- **Zustand** - Client state management

### Backend
- **NestJS** - Node.js framework
- **TypeScript** - Type safety
- **TypeORM** - Database ORM
- **PostgreSQL** - Primary database
- **Redis** - Caching and playback state
- **Socket.io** - WebSocket server
- **JWT** - Authentication
- **bcrypt** - Password hashing

## Module Architecture

### Auth Module
- User signup/login
- JWT token generation and refresh
- Password hashing and validation

### Users Module
- User profile management
- User settings

### Rooms Module
- Room creation and management
- Room membership
- Room permissions (host/cohost/viewer)
- Password protection

### Playback Module
- Playback state management (Redis)
- Video synchronization

### Chat Module
- Real-time messaging
- Message history

### AI Module
- Movie recommendations
- Mood-based suggestions

### Realtime Module
- WebSocket gateway
- Real-time event broadcasting
- Playback sync events
- Chat events

## Database Entities

- `users` - User accounts
- `rooms` - Watch party rooms
- `room_members` - Room membership and roles
- `chat_messages` - Chat messages
- Additional entities to be added as features are implemented

## Development Status

**Phase 1 - Core MVP** (Current)
- ✅ Project structure
- ✅ Authentication (signup/login)
- ✅ Room creation/management
- ✅ Basic UI layout
- ⏳ Video playback sync
- ⏳ Real-time chat
- ⏳ WebSocket integration

See `docs/09_MVP_AND_PHASES.md` for full roadmap.

