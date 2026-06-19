import {
    Column,
    CreateDateColumn,
    Entity,
    Index,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import type { ProjectStatus } from '../types/domain.js';
import { CardEntity } from './Card.js';
import { ProjectMemberEntity } from './ProjectMember.js';
import { UserEntity } from './User.js';

@Entity({ name: 'projects' })
export class ProjectEntity {
  @PrimaryGeneratedColumn('uuid')
  public id!: string;

  @Column({ type: 'varchar', length: 160 })
  public name!: string;

  @Column({ type: 'text' })
  public description!: string;

  @Column({ type: 'varchar', length: 32, default: 'created' })
  public status!: ProjectStatus;

  @Index()
  @Column({ type: 'varchar', length: 255, name: 'created_by', nullable: true })
  public createdById!: string | null;

  @ManyToOne(() => UserEntity, (user) => user.createdProjects, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  public createdBy!: UserEntity | null;

  @Column({ type: 'timestamp', name: 'archived_at', nullable: true })
  public archivedAt!: Date | null;

  @CreateDateColumn({ name: 'created_at' })
  public createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  public updatedAt!: Date;

  @OneToMany(() => CardEntity, (card) => card.project)
  public cards!: CardEntity[];

  @OneToMany(() => ProjectMemberEntity, (membership) => membership.project)
  public memberships!: ProjectMemberEntity[];
}

