import { ActivityEntryEntity, ProjectEntity, ProjectMemberEntity } from '../entities/index.js';
import { AppError } from '../errors/app-error.js';
import { ActivityRepository } from '../repositories/activity.repository.js';
import { ProjectMemberRepository } from '../repositories/project-member.repository.js';
import { ProjectRepository } from '../repositories/project.repository.js';
import { UserRepository } from '../repositories/user.repository.js';
import type { CreateProjectInput, UpdateProjectInput } from '../validators/project.validator.js';

export class ProjectService {
  public constructor(
    private readonly projects: ProjectRepository,
    private readonly memberships: ProjectMemberRepository,
    private readonly users: UserRepository,
    private readonly activities: ActivityRepository,
  ) {}

  public listProjects(): Promise<ProjectEntity[]> {
    return this.projects.findAll();
  }

  public async getProject(id: string): Promise<ProjectEntity> {
    const project = await this.projects.findById(id);
    if (!project) {
      throw new AppError('Project not found', 404, 'PROJECT_NOT_FOUND');
    }

    return project;
  }

  public async createProject(userId: string, input: CreateProjectInput): Promise<ProjectEntity> {
    const creator = await this.users.findById(userId);
    if (!creator) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    const project = new ProjectEntity();
    project.name = input.name.trim();
    project.description = input.description.trim();
    project.status = 'created';
    project.createdBy = creator;
    project.createdById = creator.id;
    project.archivedAt = null;

    const saved = await this.projects.save(project);
    const membership = new ProjectMemberEntity();
    membership.project = saved;
    membership.projectId = saved.id;
    membership.user = creator;
    membership.userId = creator.id;
    await this.memberships.save(membership);

    const activity = new ActivityEntryEntity();
    activity.actor = creator;
    activity.actorId = creator.id;
    activity.entityId = saved.id;
    activity.entityType = 'project';
    activity.type = 'project-created';
    activity.details = { name: saved.name };
    activity.card = null;
    await this.activities.save(activity);

    return saved;
  }

  public async updateProject(id: string, actorId: string, input: UpdateProjectInput): Promise<ProjectEntity> {
    const project = await this.getProject(id);
    const actor = await this.users.findById(actorId);
    if (!actor) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    const changes: Record<string, unknown> = {};

    if (input.name !== undefined) {
      project.name = input.name.trim();
      changes.name = project.name;
    }

    if (input.description !== undefined) {
      project.description = input.description.trim();
      changes.description = project.description;
    }

    if (input.status !== undefined) {
      project.status = input.status;
      changes.status = project.status;
    }

    const saved = await this.projects.save(project);
    if (Object.keys(changes).length > 0) {
      const activity = new ActivityEntryEntity();
      activity.actor = actor;
      activity.actorId = actor.id;
      activity.entityId = saved.id;
      activity.entityType = 'project';
      activity.type = 'project-updated';
      activity.details = changes;
      activity.card = null;
      await this.activities.save(activity);
    }

    return saved;
  }

  public async archiveProject(id: string, actorId: string): Promise<ProjectEntity> {
    const project = await this.getProject(id);
    const actor = await this.users.findById(actorId);
    if (!actor) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    project.status = 'done';
    project.archivedAt = new Date();
    const saved = await this.projects.save(project);

    const activity = new ActivityEntryEntity();
    activity.actor = actor;
    activity.actorId = actor.id;
    activity.entityId = saved.id;
    activity.entityType = 'project';
    activity.type = 'project-archived';
    activity.details = { archivedAt: saved.archivedAt?.toISOString() ?? null };
    activity.card = null;
    await this.activities.save(activity);

    return saved;
  }

  public async addMember(projectId: string, userId: string): Promise<ProjectMemberEntity> {
    const project = await this.getProject(projectId);
    const user = await this.users.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    const membership = new ProjectMemberEntity();
    membership.project = project;
    membership.projectId = project.id;
    membership.user = user;
    membership.userId = user.id;
    return this.memberships.save(membership);
  }
}
