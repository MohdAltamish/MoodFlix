import { IsString, IsOptional, IsBoolean } from 'class-validator'

export class UpdateRoomDto {
  @IsString()
  @IsOptional()
  name?: string

  @IsString()
  @IsOptional()
  description?: string

  @IsBoolean()
  @IsOptional()
  is_public?: boolean

  @IsString()
  @IsOptional()
  password?: string

  @IsString()
  @IsOptional()
  theme?: string
}

