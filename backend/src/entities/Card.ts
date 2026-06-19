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
import type { CardStatus } from '../types/domain.js';
import { ActivityEntryEntity } from './ActivityEntry.js';
import { CommentEntity } from './Comment.js';
import { ProjectEntity } from './Project.js';
import { UserEntity } from './User.js';

@Entity({ name: 'cards' })
export class CardEntity {
  @PrimaryGeneratedColumn('uuid')
  public id!: string;

  @Column({ type: 'varchar', length: 200 })
  public title!: string;

  @Column({ type: 'text' })
  public description!: string;

  @Column({ type: 'int', name: 'estimated_hours', default: 0 })
  public estimatedHours!: number;

  @Column({ type: 'varchar', length: 32, default: 'created' })
  public status!: CardStatus;

  @Index()
  @Column({ type: 'varchar', length: 255, name: 'project_id' })
  public projectId!: string;

  @Index()
  @Column({ type: 'varchar', length: 255, name: 'created_by' })
  public createdById!: string;

  @Index()
  @Column({ type: 'varchar', length: 255, name: 'assigned_to', nullable: true })
  public assignedToId!: string | null;

  @ManyToOne(() => ProjectEntity, (project) => project.cards, {
    onDelete: 'CASCADE',
  })
  public project!: ProjectEntity;

  @ManyToOne(() => UserEntity, (user) => user.createdCards, {
    onDelete: 'CASCADE',
  })
  public createdBy!: UserEntity;

  @ManyToOne(() => UserEntity, (user) => user.assignedCards, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  public assignedTo!: UserEntity | null;

  @OneToMany(() => CommentEntity, (comment) => comment.card)
  public comments!: CommentEntity[];

  @OneToMany(() => ActivityEntryEntity, (activity) => activity.card)
  public activityEntries!: ActivityEntryEntity[];

  @CreateDateColumn({ name: 'created_at' })
  public createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  public updatedAt!: Date;
}

