// Shared TypeScript types between frontend and backend

export interface User {
  id: string
  username: string
  email: string
  avatar_url?: string
  bio?: string
  status: 'online' | 'offline' | 'invisible'
  created_at: string
  updated_at: string
}

export interface Room {
  id: string
  name: string
  description?: string
  host_id: string
  is_public: boolean
  password_hash?: string
  theme: string
  playback_mode: 'link' | 'local' | 'browser' | 'screen_share'
  created_at: string
  updated_at: string
}

export interface PlaybackState {
  current_video_id?: string
  position: number
  playing: boolean
  last_update_time: string
}

