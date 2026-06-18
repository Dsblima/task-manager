import 'reflect-metadata';
import { DataSource } from 'typeorm';
import {
  ActivityEntryEntity,
  CardEntity,
  CommentEntity,
  ProjectEntity,
  ProjectMemberEntity,
  UserEntity,
} from '../entities';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [
    UserEntity,
    ProjectEntity,
    ProjectMemberEntity,
    CardEntity,
    CommentEntity,
    ActivityEntryEntity,
  ],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
  logging: false,
});
