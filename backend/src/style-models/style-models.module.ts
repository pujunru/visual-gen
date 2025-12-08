import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StyleModel } from './style-model.entity';
import { StyleModelsService } from './style-models.service';
import { StyleModelsController } from './style-models.controller';

@Module({
  imports: [TypeOrmModule.forFeature([StyleModel])],
  controllers: [StyleModelsController],
  providers: [StyleModelsService],
  exports: [StyleModelsService],
})
export class StyleModelsModule {}
