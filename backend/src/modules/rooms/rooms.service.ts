import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import * as bcrypt from 'bcrypt'
import { Room } from './entities/room.entity'
import { RoomMember, RoomRole } from './entities/room-member.entity'
import { CreateRoomDto } from './dto/create-room.dto'
import { UpdateRoomDto } from './dto/update-room.dto'

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Room)
    private roomsRepository: Repository<Room>,
    @InjectRepository(RoomMember)
    private roomMembersRepository: Repository<RoomMember>,
  ) {}

  async create(userId: string, createRoomDto: CreateRoomDto) {
    const { password, ...roomData } = createRoomDto

    const room = this.roomsRepository.create({
      ...roomData,
      host_id: userId,
      password_hash: password ? await bcrypt.hash(password, 10) : undefined,
    })

    const savedRoom = await this.roomsRepository.save(room)

    // Add host as room member
    await this.roomMembersRepository.save({
      room_id: savedRoom.id,
      user_id: userId,
      role: RoomRole.HOST,
    })

    return savedRoom
  }

  async findAll(query: any) {
    const { is_public, search } = query
    const where: any = {}

    if (is_public !== undefined) {
      where.is_public = is_public === 'true'
    }

    return this.roomsRepository.find({
      where,
      relations: ['host'],
    })
  }

  async findOne(id: string) {
    const room = await this.roomsRepository.findOne({
      where: { id },
      relations: ['host'],
    })

    if (!room) {
      throw new NotFoundException('Room not found')
    }

    return room
  }

  async join(userId: string, roomId: string, password?: string) {
    const room = await this.findOne(roomId)

    // Check if already a member
    const existingMember = await this.roomMembersRepository.findOne({
      where: { room_id: roomId, user_id: userId },
    })

    if (existingMember) {
      throw new ConflictException('Already a member of this room')
    }

    // Check password if room is password protected
    if (room.password_hash) {
      if (!password) {
        throw new ForbiddenException('Password required')
      }
      const isPasswordValid = await bcrypt.compare(password, room.password_hash)
      if (!isPasswordValid) {
        throw new ForbiddenException('Invalid password')
      }
    }

    // Add user as member
    const member = await this.roomMembersRepository.save({
      room_id: roomId,
      user_id: userId,
      role: RoomRole.VIEWER,
    })

    return member
  }

  async leave(userId: string, roomId: string) {
    const member = await this.roomMembersRepository.findOne({
      where: { room_id: roomId, user_id: userId },
    })

    if (!member) {
      throw new NotFoundException('Not a member of this room')
    }

    await this.roomMembersRepository.remove(member)
    return { message: 'Left room successfully' }
  }

  async update(userId: string, roomId: string, updateRoomDto: UpdateRoomDto) {
    const room = await this.findOne(roomId)

    if (room.host_id !== userId) {
      throw new ForbiddenException('Only host can update room')
    }

    const { password, ...updateData } = updateRoomDto

    if (password) {
      updateData.password_hash = await bcrypt.hash(password, 10)
    }

    await this.roomsRepository.update(roomId, updateData)
    return this.findOne(roomId)
  }

  async remove(userId: string, roomId: string) {
    const room = await this.findOne(roomId)

    if (room.host_id !== userId) {
      throw new ForbiddenException('Only host can delete room')
    }

    await this.roomsRepository.remove(room)
    return { message: 'Room deleted successfully' }
  }
}

