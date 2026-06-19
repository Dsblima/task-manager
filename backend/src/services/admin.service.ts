import { ActivityEntryEntity } from '../entities/index.js';
import { AppError } from '../errors/app-error.js';
import { ActivityRepository } from '../repositories/activity.repository.js';
import { CardRepository } from '../repositories/card.repository.js';
import { ProjectRepository } from '../repositories/project.repository.js';
import { UserRepository } from '../repositories/user.repository.js';

export class AdminService {
  public constructor(
    private readonly users: UserRepository,
    private readonly projects: ProjectRepository,
    private readonly cards: CardRepository,
    private readonly activities: ActivityRepository,
  ) {}

  public async promoteUser(userId: string, actorId: string): Promise<void> {
    const user = await this.users.findById(userId);
    const actor = await this.users.findById(actorId);
    if (!user || !actor) {
      throw new AppError('Resource not found', 404, 'RESOURCE_NOT_FOUND');
    }

    user.isAdmin = true;
    await this.users.save(user);

    const activity = new ActivityEntryEntity();
    activity.actor = actor;
    activity.actorId = actor.id;
    activity.entityId = user.id;
    activity.entityType = 'user';
    activity.type = 'user-promoted';
    activity.details = { isAdmin: true };
    activity.card = null;
    await this.activities.save(activity);
  }

  public async revokeAdmin(userId: string, actorId: string): Promise<void> {
    const user = await this.users.findById(userId);
    const actor = await this.users.findById(actorId);
    if (!user || !actor) {
      throw new AppError('Resource not found', 404, 'RESOURCE_NOT_FOUND');
    }

    user.isAdmin = false;
    await this.users.save(user);

    const activity = new ActivityEntryEntity();
    activity.actor = actor;
    activity.actorId = actor.id;
    activity.entityId = user.id;
    activity.entityType = 'user';
    activity.type = 'user-revoked';
    activity.details = { isAdmin: false };
    activity.card = null;
    await this.activities.save(activity);
  }

  public async removeUser(userId: string): Promise<void> {
    const user = await this.users.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    await this.users.remove(user);
  }

  public async archiveProject(projectId: string, actorId: string): Promise<void> {
    const project = await this.projects.findById(projectId);
    const actor = await this.users.findById(actorId);
    if (!project || !actor) {
      throw new AppError('Resource not found', 404, 'RESOURCE_NOT_FOUND');
    }

    project.status = 'done';
    project.archivedAt = new Date();
    await this.projects.save(project);

    const activity = new ActivityEntryEntity();
    activity.actor = actor;
    activity.actorId = actor.id;
    activity.entityId = project.id;
    activity.entityType = 'project';
    activity.type = 'project-archived';
    activity.details = { archivedAt: project.archivedAt.toISOString() };
    activity.card = null;
    await this.activities.save(activity);
  }

  public async reopenCard(cardId: string, actorId: string): Promise<void> {
    const card = await this.cards.findById(cardId);
    const actor = await this.users.findById(actorId);
    if (!card || !actor) {
      throw new AppError('Resource not found', 404, 'RESOURCE_NOT_FOUND');
    }

    if (card.status !== 'done') {
      throw new AppError('Only completed cards can be reopened', 409, 'CARD_NOT_DONE');
    }

    card.status = 'selected';
    await this.cards.save(card);

    const activity = new ActivityEntryEntity();
    activity.actor = actor;
    activity.actorId = actor.id;
    activity.entityId = card.id;
    activity.entityType = 'card';
    activity.type = 'card-reopened';
    activity.details = { status: card.status };
    activity.card = card;
    await this.activities.save(activity);
  }
}
