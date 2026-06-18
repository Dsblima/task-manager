export type ProjectStatus = 'created' | 'in-progress' | 'done';

export type CardStatus =
  | 'created'
  | 'selected'
  | 'in-progress'
  | 'to-be-reviewed'
  | 'in-acceptance'
  | 'done';

export type ActivityType =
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

