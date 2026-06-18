export type ProjectStatus = 'created' | 'in-progress' | 'done';

export type CardStatus =
  | 'created'
  | 'selected'
  | 'in-progress'
  | 'to-be-reviewed'
  | 'in-acceptance'
  | 'done';

export interface UserDto {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly image: string | null;
  readonly isAdmin: boolean;
  readonly createdAt: string;
}

export interface ProjectDto {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly status: ProjectStatus;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface CardDto {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly estimatedHours: number;
  readonly status: CardStatus;
  readonly projectId: string;
  readonly createdBy: string;
  readonly assignedTo: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface CommentDto {
  readonly id: string;
  readonly cardId: string;
  readonly authorId: string;
  readonly body: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface ActivityEntryDto {
  readonly id: string;
  readonly entityType: 'card' | 'project' | 'user';
  readonly entityId: string;
  readonly actorId: string;
  readonly type:
    | 'card-created'
    | 'card-updated'
    | 'card-status-changed'
    | 'card-assigned'
    | 'card-unassigned'
    | 'comment-added'
    | 'project-created'
    | 'project-updated'
    | 'project-archived'
    | 'user-promoted'
    | 'user-revoked'
    | 'card-reopened';
  readonly details: Record<string, unknown>;
  readonly createdAt: string;
}

export interface AuthResultDto {
  readonly token: string;
  readonly user: UserDto;
}

export interface CardDetailDto extends CardDto {
  readonly comments: readonly CommentDto[];
  readonly activityHistory: readonly ActivityEntryDto[];
}

