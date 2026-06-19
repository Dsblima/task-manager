import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import type { ActivityType } from '../types/domain.js';
import { CardEntity } from './Card.js';
import { UserEntity } from './User.js';

@Entity({ name: 'activity_entries' })
export class ActivityEntryEntity {
  @PrimaryGeneratedColumn('uuid')
  public id!: string;

  @Column({ type: 'varchar', length: 16, name: 'entity_type' })
  public entityType!: 'card' | 'project' | 'user';

  @Column({ type: 'varchar', length: 255, name: 'entity_id' })
  public entityId!: string;

  @Column({ type: 'varchar', length: 255, name: 'actor_id' })
  public actorId!: string;

  @Column({ type: 'varchar', length: 32 })
  public type!: ActivityType;

  @Column({ type: 'jsonb', default: {} })
  public details!: Record<string, unknown>;

  @ManyToOne(() => CardEntity, (card) => card.activityEntries, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  public card!: CardEntity | null;

  @ManyToOne(() => UserEntity, (user) => user.activityEntries, {
    onDelete: 'CASCADE',
  })
  public actor!: UserEntity;

  @CreateDateColumn({ name: 'created_at' })
  public createdAt!: Date;
}

