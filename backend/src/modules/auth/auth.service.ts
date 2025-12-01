import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import * as bcrypt from 'bcrypt'
import { User } from '../users/entities/user.entity'
import { SignupDto } from './dto/signup.dto'

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async signup(signupDto: SignupDto) {
    const { email, username, password } = signupDto

    // Check if user exists
    const existingUser = await this.usersRepository.findOne({
      where: [{ email }, { username }],
    })

    if (existingUser) {
      throw new ConflictException('User with this email or username already exists')
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10)

    // Create user
    const user = this.usersRepository.create({
      email,
      username,
      password_hash: passwordHash,
    })

    await this.usersRepository.save(user)

    // Generate tokens
    const tokens = await this.generateTokens(user)

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar_url: user.avatar_url,
      },
      ...tokens,
    }
  }

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersRepository.findOne({ where: { email } })
    if (!user) {
      return null
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash)
    if (!isPasswordValid) {
      return null
    }

    const { password_hash, ...result } = user
    return result
  }

  async login(user: any) {
    const tokens = await this.generateTokens(user)
    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar_url: user.avatar_url,
      },
      ...tokens,
    }
  }

  async logout(userId: string) {
    // TODO: Implement token blacklisting or session management
    return { message: 'Logged out successfully' }
  }

  async refresh(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET || 'default-refresh-secret',
      })

      const user = await this.usersRepository.findOne({
        where: { id: payload.sub },
      })

      if (!user) {
        throw new UnauthorizedException()
      }

      return this.generateTokens(user)
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token')
    }
  }

  private async generateTokens(user: any) {
    const payload = { email: user.email, sub: user.id }

    const access_token = this.jwtService.sign(payload)
    const refresh_token = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET || 'default-refresh-secret',
      expiresIn: '7d',
    })

    return {
      access_token,
      refresh_token,
    }
  }
}

