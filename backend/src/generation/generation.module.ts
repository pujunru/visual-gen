import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { Generation } from './generation.entity';
import { GeminiService } from './gemini.service';
import { GenerationController } from './generation.controller';
import { StyleModelsModule } from '../style-models/style-models.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Generation]),
    ConfigModule,
    StyleModelsModule,
  ],
  controllers: [GenerationController],
  providers: [GeminiService],
})
export class GenerationModule {}
