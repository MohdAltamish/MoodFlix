import { Module } from '@nestjs/common'
import { PlaybackController } from './playback.controller'
import { PlaybackService } from './playback.service'

@Module({
  controllers: [PlaybackController],
  providers: [PlaybackService],
  exports: [PlaybackService],
  imports: [], // Redis is provided globally in AppModule
})
export class PlaybackModule {}

