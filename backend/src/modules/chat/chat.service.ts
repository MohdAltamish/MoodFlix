import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { ChatMessage } from './entities/chat-message.entity'

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(ChatMessage)
    private messagesRepository: Repository<ChatMessage>,
  ) {}

  async getMessages(roomId: string, query: any) {
    const { limit = 50, offset = 0 } = query
    return this.messagesRepository.find({
      where: { room_id: roomId },
      relations: ['user'],
      order: { created_at: 'DESC' },
      take: limit,
      skip: offset,
    })
  }

  async createMessage(userId: string, roomId: string, content: string) {
    const message = this.messagesRepository.create({
      room_id: roomId,
      user_id: userId,
      content,
      message_type: 'text',
    })

    return this.messagesRepository.save(message)
  }
}

