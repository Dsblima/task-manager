import type {
    ActivityEntryEntity,
    CardEntity,
    CommentEntity,
    ProjectEntity,
    ProjectMemberEntity,
    UserEntity,
} from '../entities/index.js';
import type {
    ActivityType,
    CardDto,
    CardStatus,
    ProjectDto,
    ProjectStatus,
    UserDto,
} from '../types/domain.js';

export const userToDto = (user: UserEntity): UserDto => ({
  id: user.id,
  name: user.name,
  email: user.email,
  image: user.image,
  isAdmin: user.isAdmin,
  createdAt: user.createdAt.toISOString(),
});

export const projectToDto = (project: ProjectEntity): ProjectDto => ({
  id: project.id,
  name: project.name,
  description: project.description,
  status: project.status as ProjectStatus,
  createdAt: project.createdAt.toISOString(),
  updatedAt: project.updatedAt.toISOString(),
});

export const cardToDto = (card: CardEntity): CardDto => ({
  id: card.id,
  title: card.title,
  description: card.description,
  estimatedHours: card.estimatedHours,
  status: card.status as CardStatus,
  projectId: card.projectId,
  createdBy: card.createdById,
  assignedTo: card.assignedToId,
  createdAt: card.createdAt.toISOString(),
  updatedAt: card.updatedAt.toISOString(),
});

export const commentToDto = (comment: CommentEntity) => ({
  id: comment.id,
  cardId: comment.cardId,
  authorId: comment.authorId,
  body: comment.body,
  createdAt: comment.createdAt.toISOString(),
  updatedAt: comment.updatedAt.toISOString(),
});

export const activityToDto = (activity: ActivityEntryEntity) => ({
  id: activity.id,
  entityType: activity.entityType,
  entityId: activity.entityId,
  actorId: activity.actorId,
  type: activity.type as ActivityType,
  details: activity.details,
  createdAt: activity.createdAt.toISOString(),
});

export const membershipToDto = (membership: ProjectMemberEntity) => ({
  id: membership.id,
  projectId: membership.projectId,
  userId: membership.userId,
  joinedAt: membership.joinedAt.toISOString(),
});

