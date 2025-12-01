import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common'
import { RoomsService } from './rooms.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { CreateRoomDto } from './dto/create-room.dto'
import { UpdateRoomDto } from './dto/update-room.dto'

@Controller('rooms')
@UseGuards(JwtAuthGuard)
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Post()
  create(@Request() req, @Body() createRoomDto: CreateRoomDto) {
    return this.roomsService.create(req.user.id, createRoomDto)
  }

  @Get()
  findAll(@Query() query: any) {
    return this.roomsService.findAll(query)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.roomsService.findOne(id)
  }

  @Post(':id/join')
  join(@Request() req, @Param('id') id: string, @Body() body: { password?: string }) {
    return this.roomsService.join(req.user.id, id, body.password)
  }

  @Post(':id/leave')
  leave(@Request() req, @Param('id') id: string) {
    return this.roomsService.leave(req.user.id, id)
  }

  @Patch(':id')
  update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateRoomDto: UpdateRoomDto,
  ) {
    return this.roomsService.update(req.user.id, id, updateRoomDto)
  }

  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.roomsService.remove(req.user.id, id)
  }
}

