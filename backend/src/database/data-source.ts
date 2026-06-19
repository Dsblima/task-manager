import dotenv from 'dotenv';
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import {
  ActivityEntryEntity,
  CardEntity,
  CommentEntity,
  ProjectEntity,
  ProjectMemberEntity,
  UserEntity,
} from '../entities/index.js';

dotenv.config();
export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL as string,
  entities: [
    UserEntity,
    ProjectEntity,
    ProjectMemberEntity,
    CardEntity,
    CommentEntity,
    ActivityEntryEntity,
  ],
  migrations: process.env.NODE_ENV === 'production' ? ['dist/migrations/*.js'] : ['src/migrations/*.ts'],
  synchronize: false,
  logging: false,
});
