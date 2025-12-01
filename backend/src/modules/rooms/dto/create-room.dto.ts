import { IsString, IsOptional, IsBoolean, MinLength } from 'class-validator'

export class CreateRoomDto {
  @IsString()
  @MinLength(1)
  name: string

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

