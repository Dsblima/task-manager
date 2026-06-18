import {
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Column,
  Unique,
} from 'typeorm';
import { ProjectEntity } from './Project';
import { UserEntity } from './User';

@Entity({ name: 'project_members' })
@Unique(['projectId', 'userId'])
export class ProjectMemberEntity {
  @PrimaryGeneratedColumn('uuid')
  public id!: string;

  @Column({ type: 'varchar', length: 255, name: 'project_id' })
  public projectId!: string;

  @Column({ type: 'varchar', length: 255, name: 'user_id' })
  public userId!: string;

  @ManyToOne(() => ProjectEntity, (project) => project.memberships, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'project_id' })
  public project!: ProjectEntity;

  @ManyToOne(() => UserEntity, (user) => user.projectMemberships, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  public user!: UserEntity;

  @CreateDateColumn({ name: 'joined_at' })
  public joinedAt!: Date;

  @CreateDateColumn({ name: 'created_at' })
  public createdAt!: Date;
}
