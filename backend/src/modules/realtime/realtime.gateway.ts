import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets'
import { Server, Socket } from 'socket.io'

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
})
export class RealtimeGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`)
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`)
  }

  @SubscribeMessage('room:join')
  handleRoomJoin(client: Socket, payload: { roomId: string }) {
    client.join(`room:${payload.roomId}`)
    this.server.to(`room:${payload.roomId}`).emit('room:user_joined', {
      userId: client.id,
    })
  }

  @SubscribeMessage('room:leave')
  handleRoomLeave(client: Socket, payload: { roomId: string }) {
    client.leave(`room:${payload.roomId}`)
    this.server.to(`room:${payload.roomId}`).emit('room:user_left', {
      userId: client.id,
    })
  }

  @SubscribeMessage('playback:play')
  handlePlaybackPlay(client: Socket, payload: { roomId: string }) {
    this.server.to(`room:${payload.roomId}`).emit('playback:play')
  }

  @SubscribeMessage('playback:pause')
  handlePlaybackPause(client: Socket, payload: { roomId: string }) {
    this.server.to(`room:${payload.roomId}`).emit('playback:pause')
  }

  @SubscribeMessage('playback:seek')
  handlePlaybackSeek(client: Socket, payload: { roomId: string; position: number }) {
    this.server.to(`room:${payload.roomId}`).emit('playback:seek', {
      position: payload.position,
    })
  }

  @SubscribeMessage('chat:message')
  handleChatMessage(client: Socket, payload: { roomId: string; message: string }) {
    this.server.to(`room:${payload.roomId}`).emit('chat:new_message', {
      userId: client.id,
      message: payload.message,
      timestamp: new Date().toISOString(),
    })
  }
}

