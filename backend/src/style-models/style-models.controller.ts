import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { StyleModelsService } from './style-models.service';

@Controller('style-models')
export class StyleModelsController {
  constructor(private readonly styleModelsService: StyleModelsService) {}

  @Post()
  create(
    @Body()
    createStyleModelDto: {
      name: string;
      description?: string;
      trainingImages: string[];
    },
  ) {
    return this.styleModelsService.create(createStyleModelDto);
  }

  @Get()
  findAll() {
    return this.styleModelsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.styleModelsService.findOne(id);
  }
}
