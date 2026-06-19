import {
    Column,
    CreateDateColumn,
    Entity,
    Index,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { ActivityEntryEntity } from './ActivityEntry.js';
import { CardEntity } from './Card.js';
import { CommentEntity } from './Comment.js';
import { ProjectEntity } from './Project.js';
import { ProjectMemberEntity } from './ProjectMember.js';

@Entity({ name: 'users' })
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  public id!: string;

  @Column({ type: 'varchar', length: 120 })
  public name!: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255 })
  public email!: string;

  @Column({ type: 'varchar', length: 255, name: 'password_hash' })
  public passwordHash!: string;

  @Column({ type: 'varchar', length: 512, nullable: true })
  public image!: string | null;

  @Column({ type: 'boolean', name: 'is_admin', default: false })
  public isAdmin!: boolean;

  @CreateDateColumn({ name: 'created_at' })
  public createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  public updatedAt!: Date;

  @OneToMany(() => CardEntity, (card) => card.createdBy)
  public createdCards!: CardEntity[];

  @OneToMany(() => CardEntity, (card) => card.assignedTo)
  public assignedCards!: CardEntity[];

  @OneToMany(() => CommentEntity, (comment) => comment.author)
  public comments!: CommentEntity[];

  @OneToMany(() => ProjectEntity, (project) => project.createdBy)
  public createdProjects!: ProjectEntity[];

  @OneToMany(() => ProjectMemberEntity, (membership) => membership.user)
  public projectMemberships!: ProjectMemberEntity[];

  @OneToMany(() => ActivityEntryEntity, (activity) => activity.actor)
  public activityEntries!: ActivityEntryEntity[];
}

