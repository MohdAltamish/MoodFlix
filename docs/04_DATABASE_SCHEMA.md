# 04 – DATABASE SCHEMA (POSTGRESQL)

Use PostgreSQL as the main relational database.

Define at least the following tables (you may add helper tables as needed):

## users

- id (UUID, PK)
- email (unique)
- username (unique)
- password_hash
- avatar_url (nullable)
- bio (nullable)
- status (enum: online, offline, invisible)
- created_at (timestamp)
- updated_at (timestamp)

## user_settings

- id (PK)
- user_id (FK -> users.id)
- show_activity (bool, default true)
- allow_friend_requests (bool, default true)
- allow_dms (bool, default true)
- preferred_theme (string, nullable)

## friends

- id (PK)
- user_id (FK -> users.id)
- friend_id (FK -> users.id)
- status (enum: pending, accepted, blocked)
- created_at

## sessions

- id (PK)
- user_id (FK -> users.id)
- device_info (string)
- ip_hash (string)
- created_at
- last_active

## rooms

- id (UUID, PK)
- name (string)
- description (text, nullable)
- host_id (FK -> users.id)
- is_public (bool)
- password_hash (nullable)
- theme (string)
- playback_mode (enum: link, local, browser, screen_share)
- created_at
- updated_at

## room_members

- id (PK)
- room_id (FK -> rooms.id)
- user_id (FK -> users.id)
- role (enum: host, cohost, viewer)
- joined_at

## videos

Represents a video item within a room or globally (for queue items).

- id (UUID, PK)
- room_id (FK -> rooms.id)
- type (enum: link, local, browser, screen_share)
- source_url (text, nullable, used for link/browser)
- local_identifier (text, nullable, if needed for local stream ID)
- title (string)
- duration_seconds (int, nullable)
- thumbnail_url (text, nullable)
- added_by (FK -> users.id)
- created_at

## queues

Represents the queue order for a room.

- id (PK)
- room_id (FK -> rooms.id)
- video_id (FK -> videos.id)
- position (int)
- added_at

## chat_messages

- id (PK)
- room_id (FK -> rooms.id)
- user_id (FK -> users.id, nullable for system messages)
- content (text)
- message_type (enum: text, system, reaction, poll)
- created_at

## polls

- id (PK)
- room_id (FK -> rooms.id)
- question (text)
- created_by (FK -> users.id)
- created_at

## poll_options

- id (PK)
- poll_id (FK -> polls.id)
- option_text (text)

## poll_votes

- id (PK)
- poll_id (FK -> polls.id)
- option_id (FK -> poll_options.id)
- user_id (FK -> users.id)
- created_at

## reports

- id (PK)
- reported_by (FK -> users.id)
- target_type (enum: user, message, room)
- target_id (UUID or appropriate FK)
- reason (text)
- created_at
- status (enum: open, reviewing, resolved)

## ai_assistant_logs

- id (PK)
- user_id (FK -> users.id, nullable for anonymous)
- room_id (FK -> rooms.id, nullable)
- mood (string)
- query_text (text, nullable)
- recommendations (JSONB)
- chosen_item_index (int, nullable)
- feedback_rating (int, nullable)  -- e.g., 1–5 stars
- created_at

Additional tables for mini-games, trivia, and scene markers can be added as needed.

Indexes:
- Add indexes on foreign keys.
- Add composite indexes where frequent queries happen, e.g., (room_id, created_at) on `chat_messages`.