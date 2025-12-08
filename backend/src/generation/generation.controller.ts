import { Controller, Post, Body, Get } from '@nestjs/common';
import { GeminiService } from './gemini.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Generation } from './generation.entity';
import { Repository } from 'typeorm';

@Controller('generate')
export class GenerationController {
  constructor(
    private readonly geminiService: GeminiService,
    @InjectRepository(Generation)
    private generationRepository: Repository<Generation>,
  ) {}

  @Post()
  async generate(@Body() body: { prompt: string; styleModelId?: string }) {
    const imageUrl = await this.geminiService.generateImage(
      body.prompt,
      body.styleModelId,
    );

    const generation = this.generationRepository.create({
      prompt: body.prompt,
      styleModelId: body.styleModelId,
      imageUrl: imageUrl,
    });

    return this.generationRepository.save(generation);
  }

  @Post('analyze')
  async analyzeImages(@Body() body: { images: string[] }) {
    if (!body.images || body.images.length === 0) {
      throw new Error('No images provided');
    }
    return this.geminiService.analyzeImages(body.images);
  }

  @Get()
  async getHistory() {
    return this.generationRepository.find({
      order: { createdAt: 'DESC' },
      take: 20,
    });
  }
}
