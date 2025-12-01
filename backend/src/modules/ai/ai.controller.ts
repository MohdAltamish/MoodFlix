import { Controller, Post, Body, UseGuards } from '@nestjs/common'
import { AIService } from './ai.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AIController {
  constructor(private readonly aiService: AIService) {}

  @Post('recommendations')
  getRecommendations(@Body() body: any) {
    return this.aiService.getRecommendations(body)
  }
}

