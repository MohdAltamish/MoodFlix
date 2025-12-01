# 06 – AI MOVIE WATCH ASSISTANT SPEC

You are implementing the AI Movie Watch Assistant that suggests movies/series based on mood, preferences, viewing history, and context.

## Goals

- Help users or groups decide **what to watch**.
- Use mood-based inputs (e.g., “chill”, “happy”, “sad”, “emotional”, “thriller”).
- Consider:
  - User’s past watched content.
  - User’s genre preferences.
  - Group mood if in a room.
  - Global trends/popularity.

## Frontend Integration

- UI in `<AIWatchAssistantPanel />`:
  - Mood selection (chips or dropdown).
  - Optional:
    - Genre filters.
    - Runtime filters (e.g., < 2h).
  - Button: “Suggest something”.
  - Show a list of recommendations:
    - Title.
    - Year.
    - Genre.
    - Summary.
    - Runtime.
    - Poster.
    - Where to watch.
  - Buttons:
    - “Add to queue”.
    - “Mark as watched”.
    - “Not interested”.

## Backend Logic

- Endpoint: `POST /ai/recommendations`
  - Input:
    - user_id (if logged in).
    - room_id (if in a room).
    - mood (string).
    - optional constraints: genres[], runtime_min, runtime_max, language.
  - Output:
    - array of:
      - id / external_id
      - title
      - overview
      - release_year
      - genres[]
      - runtime_minutes
      - poster_url
      - platform_info (if available)
      - reason (one or two sentences explaining why this was suggested).

### Data Sources

- External movie database API (e.g., TMDB) for:
  - Basic metadata.
  - Popular and trending lists.
  - Genre mapping.

- Internal logs:
  - `ai_assistant_logs`
  - User watched history (derived from what they add to queue or start watching).

### Recommendation Strategy (High-level)

1. Convert mood to “target genres/tones”. Example mapping:
   - "chill" → slice-of-life, comedy, feel-good.
   - "happy" → comedy, adventure.
   - "sad"/"emotional" → drama, romance.
   - "thriller" → thriller, mystery, horror.

2. Filter movie candidates from:
   - User’s liked genres.
   - Trending lists.
   - Popular in similar moods.

3. Rank candidates using:
   - Match between mood-genre mapping and movie genres.
   - Match with user’s viewing history (avoid repeats unless requested).
   - Group preferences (if multiple users in a room).

4. Return top N (e.g., 5–10).

5. Save interaction in `ai_assistant_logs`:
   - mood
   - recommendations
   - which one was chosen (if any).

## Group Mode

If `room_id` is provided:

- Derive group mood:
  - Majority mood chosen by participants or default mood set by room host.
- Consider combined preferences:
  - Common genres among room participants.
- Provide suggestions tailored to group rather than single user.

## Feedback Loop

Optional but recommended:

- Allow user to rate suggestion or mark:
  - “Good recommendation”
  - “Bad recommendation”
- Use this to tune future rankings or adjust simple scoring rules.

The AI assistant does not need to be a fully trained ML system at first. It can start as:

- Rule-based mapping + external API search + simple scoring.
- Later, can be upgraded to use embedding-based similarity search on movie descriptions.