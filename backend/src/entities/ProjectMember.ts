import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    Unique,
} from 'typeorm';
import { ProjectEntity } from './Project.js';
import { UserEntity } from './User.js';

@Entity({ name: 'project_members' })
@Unique(['projectId', 'userId'])
export class ProjectMemberEntity {
  @PrimaryGeneratedColumn('uuid')
  public id!: string;

  @Column({ type: 'uuid', name: 'project_id' })
  public projectId!: string;

  @Column({ type: 'uuid', name: 'user_id' })
  public userId!: string;

  @ManyToOne(() => ProjectEntity, (project) => project.memberships, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'project_id' })
  public project: any;

  @ManyToOne(() => UserEntity, (user) => user.projectMemberships, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  public user: any;

  @CreateDateColumn({ name: 'joined_at' })
  public joinedAt!: Date;

  @CreateDateColumn({ name: 'created_at' })
  public createdAt!: Date;
}
