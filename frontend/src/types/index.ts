// User types
export interface User {
  id: string
  username: string
  email: string
  avatar_url?: string
  bio?: string
  status: 'online' | 'offline' | 'invisible'
  created_at: string
}

// Room types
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

export interface RoomMember {
  id: string
  room_id: string
  user_id: string
  role: 'host' | 'cohost' | 'viewer'
  joined_at: string
}

// Video types
export interface Video {
  id: string
  room_id: string
  type: 'link' | 'local' | 'browser' | 'screen_share'
  source_url?: string
  local_identifier?: string
  title: string
  duration_seconds?: number
  thumbnail_url?: string
  added_by: string
  created_at: string
}

// Queue types
export interface QueueItem {
  id: string
  room_id: string
  video_id: string
  position: number
  added_at: string
  video?: Video
}

// Chat types
export interface ChatMessage {
  id: string
  room_id: string
  user_id?: string
  content: string
  message_type: 'text' | 'system' | 'reaction' | 'poll'
  created_at: string
  user?: User
}

// Poll types
export interface Poll {
  id: string
  room_id: string
  question: string
  created_by: string
  created_at: string
  options?: PollOption[]
  votes?: PollVote[]
}

export interface PollOption {
  id: string
  poll_id: string
  option_text: string
}

export interface PollVote {
  id: string
  poll_id: string
  option_id: string
  user_id: string
  created_at: string
}

// Playback types
export interface PlaybackState {
  current_video_id?: string
  position: number
  playing: boolean
  last_update_time: string
}

// AI Assistant types
export interface MovieRecommendation {
  id: string
  title: string
  overview: string
  release_year: number
  genres: string[]
  runtime_minutes: number
  poster_url?: string
  platform_info?: string
  reason: string
}

export interface AIRecommendationRequest {
  user_id?: string
  room_id?: string
  mood: string
  genres?: string[]
  runtime_min?: number
  runtime_max?: number
  language?: string
}

