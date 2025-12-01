import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm'
import { Room } from '../../rooms/entities/room.entity'
import { User } from '../../users/entities/user.entity'

export enum MessageType {
  TEXT = 'text',
  SYSTEM = 'system',
  REACTION = 'reaction',
  POLL = 'poll',
}

@Entity('chat_messages')
export class ChatMessage {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({ name: 'room_id' })
  room_id: string

  @ManyToOne(() => Room)
  @JoinColumn({ name: 'room_id' })
  room: Room

  @Column({ name: 'user_id', nullable: true })
  user_id?: string

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'user_id' })
  user?: User

  @Column({ type: 'text' })
  content: string

  @Column({
    name: 'message_type',
    type: 'enum',
    enum: MessageType,
    default: MessageType.TEXT,
  })
  message_type: MessageType

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date
}

