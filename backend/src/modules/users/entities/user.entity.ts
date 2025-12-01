import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm'

export enum UserStatus {
  ONLINE = 'online',
  OFFLINE = 'offline',
  INVISIBLE = 'invisible',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({ unique: true })
  email: string

  @Column({ unique: true })
  username: string

  @Column({ name: 'password_hash' })
  password_hash: string

  @Column({ name: 'avatar_url', nullable: true })
  avatar_url?: string

  @Column({ nullable: true, type: 'text' })
  bio?: string

  @Column({
    type: 'enum',
    enum: UserStatus,
    default: UserStatus.OFFLINE,
  })
  status: UserStatus

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date
}

