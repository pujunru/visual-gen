import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
} from 'typeorm';
import { StyleModel } from '../style-models/style-model.entity';

@Entity()
export class Generation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  prompt: string;

  @Column({ nullable: true })
  imageUrl: string;

  @Column({ nullable: true })
  styleModelId: string;

  @ManyToOne(() => StyleModel, { nullable: true })
  styleModel: StyleModel;

  @CreateDateColumn()
  createdAt: Date;
}
