import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm'
import { Room } from './room.entity'
import { User } from '../../users/entities/user.entity'

export enum RoomRole {
  HOST = 'host',
  COHOST = 'cohost',
  VIEWER = 'viewer',
}

@Entity('room_members')
export class RoomMember {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({ name: 'room_id' })
  room_id: string

  @ManyToOne(() => Room)
  @JoinColumn({ name: 'room_id' })
  room: Room

  @Column({ name: 'user_id' })
  user_id: string

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User

  @Column({
    type: 'enum',
    enum: RoomRole,
    default: RoomRole.VIEWER,
  })
  role: RoomRole

  @CreateDateColumn({ name: 'joined_at' })
  joined_at: Date
}

