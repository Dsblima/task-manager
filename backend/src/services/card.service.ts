import { ActivityEntryEntity, CardEntity, CommentEntity, UserEntity } from '../entities/index.js';
import { AppError } from '../errors/app-error.js';
import { ActivityRepository } from '../repositories/activity.repository.js';
import { CardRepository } from '../repositories/card.repository.js';
import { CommentRepository } from '../repositories/comment.repository.js';
import { ProjectRepository } from '../repositories/project.repository.js';
import { UserRepository } from '../repositories/user.repository.js';
import type {
    AddCommentInput,
    CreateCardInput,
    UpdateCardInput,
    UpdateCardStatusInput,
} from '../validators/card.validator.js';

const nextStatusMap: Record<CardEntity['status'], readonly CardEntity['status'][]> = {
  created: ['selected'],
  selected: ['in-progress'],
  'in-progress': ['to-be-reviewed'],
  'to-be-reviewed': ['in-acceptance'],
  'in-acceptance': ['done'],
  done: [],
};

export class CardService {
  public constructor(
    private readonly cards: CardRepository,
    private readonly projects: ProjectRepository,
    private readonly users: UserRepository,
    private readonly comments: CommentRepository,
    private readonly activities: ActivityRepository,
  ) {}

  public listCards(): Promise<CardEntity[]> {
    return this.cards.findAll();
  }

  public async getCard(id: string): Promise<CardEntity> {
    const card = await this.cards.findById(id);
    if (!card) {
      throw new AppError('Card not found', 404, 'CARD_NOT_FOUND');
    }

    return card;
  }

  public async createCard(userId: string, input: CreateCardInput): Promise<CardEntity> {
    const project = await this.projects.findById(input.projectId);
    if (!project) {
      throw new AppError('Project not found', 404, 'PROJECT_NOT_FOUND');
    }

    const creator = await this.users.findById(userId);
    if (!creator) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    const card = new CardEntity();
    card.title = input.title.trim();
    card.description = input.description.trim();
    card.estimatedHours = input.estimatedHours;
    card.status = 'created';
    card.project = project;
    card.projectId = project.id;
    card.createdBy = creator;
    card.createdById = creator.id;
    card.assignedTo = await this.resolveAssignee(input.assignedTo ?? null);
    card.assignedToId = card.assignedTo?.id ?? null;

    const saved = await this.cards.save(card);
    await this.recordActivity(saved, creator.id, 'card-created', {
      title: saved.title,
      projectId: saved.projectId,
    });

    return saved;
  }

  public async updateCard(id: string, actorId: string, input: UpdateCardInput): Promise<CardEntity> {
    const card = await this.getCard(id);
    const actor = await this.users.findById(actorId);
    if (!actor) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    const changes: Record<string, unknown> = {};

    if (input.title !== undefined) {
      card.title = input.title.trim();
      changes.title = card.title;
    }

    if (input.description !== undefined) {
      card.description = input.description.trim();
      changes.description = card.description;
    }

    if (input.estimatedHours !== undefined) {
      card.estimatedHours = input.estimatedHours;
      changes.estimatedHours = card.estimatedHours;
    }

    if (input.assignedTo !== undefined) {
      card.assignedTo = await this.resolveAssignee(input.assignedTo);
      card.assignedToId = card.assignedTo?.id ?? null;
      changes.assignedToId = card.assignedToId;
    }

    const saved = await this.cards.save(card);
    if (Object.keys(changes).length > 0) {
      await this.recordActivity(saved, actor.id, 'card-updated', changes);
    }

    return saved;
  }

  public async deleteCard(id: string): Promise<void> {
    const card = await this.getCard(id);
    await this.cards.remove(card);
  }

  public async changeStatus(id: string, actorId: string, input: UpdateCardStatusInput): Promise<CardEntity> {
    const card = await this.getCard(id);
    const actor = await this.users.findById(actorId);
    if (!actor) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    const allowed = nextStatusMap[card.status];
    if (card.status !== input.status && !allowed.includes(input.status)) {
      throw new AppError('Invalid status transition', 409, 'INVALID_STATUS_TRANSITION');
    }

    const previousStatus = card.status;
    card.status = input.status;
    const saved = await this.cards.save(card);
    await this.recordActivity(saved, actor.id, 'card-status-changed', {
      previousStatus,
      status: saved.status,
    });

    return saved;
  }

  public async reopen(id: string, actorId: string): Promise<CardEntity> {
    const card = await this.getCard(id);
    const actor = await this.users.findById(actorId);
    if (!actor) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    if (card.status !== 'done') {
      throw new AppError('Only completed cards can be reopened', 409, 'CARD_NOT_DONE');
    }

    card.status = 'selected';
    const saved = await this.cards.save(card);
    await this.recordActivity(saved, actor.id, 'card-reopened', { status: saved.status });

    return saved;
  }

  public async addComment(cardId: string, authorId: string, input: AddCommentInput): Promise<CommentEntity> {
    const card = await this.getCard(cardId);
    const author = await this.users.findById(authorId);
    if (!author) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    const comment = new CommentEntity();
    comment.card = card;
    comment.cardId = card.id;
    comment.author = author;
    comment.authorId = author.id;
    comment.body = input.body.trim();
    const saved = await this.comments.save(comment);

    await this.recordActivity(card, author.id, 'comment-added', {
      commentId: saved.id,
      body: saved.body,
    });

    return saved;
  }

  private async resolveAssignee(userId: string | null): Promise<UserEntity | null> {
    if (!userId) {
      return null;
    }

    const assignee = await this.users.findById(userId);
    if (!assignee) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    return assignee;
  }

  private async recordActivity(
    card: CardEntity,
    actorId: string,
    type: 'card-created' | 'card-updated' | 'card-status-changed' | 'comment-added' | 'card-reopened',
    details: Record<string, unknown>,
  ): Promise<void> {
    const actor = await this.users.findById(actorId);
    if (!actor) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    const activity = new ActivityEntryEntity();
    activity.actor = actor;
    activity.actorId = actor.id;
    activity.entityId = card.id;
    activity.entityType = 'card';
    activity.type = type;
    activity.details = details;
    activity.card = card;
    await this.activities.save(activity);
  }
}
