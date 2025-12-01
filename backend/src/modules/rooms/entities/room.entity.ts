import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm'
import { User } from '../../users/entities/user.entity'

export enum PlaybackMode {
  LINK = 'link',
  LOCAL = 'local',
  BROWSER = 'browser',
  SCREEN_SHARE = 'screen_share',
}

@Entity('rooms')
export class Room {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  name: string

  @Column({ nullable: true, type: 'text' })
  description?: string

  @Column({ name: 'host_id' })
  host_id: string

  @ManyToOne(() => User)
  @JoinColumn({ name: 'host_id' })
  host: User

  @Column({ name: 'is_public', default: false })
  is_public: boolean

  @Column({ name: 'password_hash', nullable: true })
  password_hash?: string

  @Column({ default: 'cinema' })
  theme: string

  @Column({
    name: 'playback_mode',
    type: 'enum',
    enum: PlaybackMode,
    default: PlaybackMode.LINK,
  })
  playback_mode: PlaybackMode

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date
}

