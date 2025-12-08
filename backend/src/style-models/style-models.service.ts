import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StyleModel } from './style-model.entity';

@Injectable()
export class StyleModelsService {
  constructor(
    @InjectRepository(StyleModel)
    private styleModelsRepository: Repository<StyleModel>,
  ) {}

  async create(createDto: {
    name: string;
    description?: string;
    trainingImages: string[];
  }): Promise<StyleModel> {
    const styleModel = this.styleModelsRepository.create({
      name: createDto.name,
      description: createDto.description,
      trainingImagesJson: JSON.stringify(createDto.trainingImages),
      status: 'ready', // Mocking immediate readiness since we aren't actually fine-tuning yet
    });
    return this.styleModelsRepository.save(styleModel);
  }

  async findAll(): Promise<StyleModel[]> {
    return this.styleModelsRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<StyleModel | null> {
    return this.styleModelsRepository.findOneBy({ id });
  }
}
