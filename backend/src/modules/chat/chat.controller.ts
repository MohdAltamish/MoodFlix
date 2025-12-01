import { Controller, Get, Post, Body, Param, UseGuards, Request, Query } from '@nestjs/common'
import { ChatService } from './chat.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

@Controller('rooms/:roomId/messages')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get()
  getMessages(@Param('roomId') roomId: string, @Query() query: any) {
    return this.chatService.getMessages(roomId, query)
  }

  @Post()
  sendMessage(
    @Request() req,
    @Param('roomId') roomId: string,
    @Body() body: { content: string },
  ) {
    return this.chatService.createMessage(req.user.id, roomId, body.content)
  }
}

