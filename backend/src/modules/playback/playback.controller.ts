import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common'
import { PlaybackService } from './playback.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

@Controller('rooms/:roomId/playback')
@UseGuards(JwtAuthGuard)
export class PlaybackController {
  constructor(private readonly playbackService: PlaybackService) {}

  @Get()
  getPlaybackState(@Param('roomId') roomId: string) {
    return this.playbackService.getState(roomId)
  }

  @Post('set')
  setPlayback(
    @Request() req,
    @Param('roomId') roomId: string,
    @Body() body: any,
  ) {
    return this.playbackService.setState(req.user.id, roomId, body)
  }
}

