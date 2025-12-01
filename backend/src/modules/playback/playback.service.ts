import { Injectable, Inject } from '@nestjs/common'
import type { Redis } from 'ioredis'

@Injectable()
export class PlaybackService {
  constructor(@Inject('REDIS_CLIENT') private readonly redis: Redis) {}

  async getState(roomId: string) {
    const state = await this.redis.get(`room:${roomId}:playback`)
    return state ? JSON.parse(state) : { position: 0, playing: false }
  }

  async setState(userId: string, roomId: string, state: any) {
    const playbackState = {
      current_video_id: state.video_id,
      position: state.position || 0,
      playing: state.playing || false,
      last_update_time: new Date().toISOString(),
    }

    await this.redis.set(
      `room:${roomId}:playback`,
      JSON.stringify(playbackState),
    )

    return playbackState
  }
}

