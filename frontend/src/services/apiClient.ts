import { fetchJson } from './http';
import type {
  AuthResultDto,
  CardDetailDto,
  CardDto,
  ProjectDto,
  UserDto,
} from '../types/domain';

export const apiClient = {
  register: (body: unknown) => fetchJson<AuthResultDto>('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body: unknown) => fetchJson<AuthResultDto>('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  me: (token: string) => fetchJson<UserDto>('/auth/me', { method: 'GET' }, token),
  updateMe: (token: string, body: unknown) =>
    fetchJson<UserDto>('/auth/me', { method: 'PUT', body: JSON.stringify(body) }, token),
  listProjects: (token: string) => fetchJson<readonly ProjectDto[]>('/projects', { method: 'GET' }, token),
  getProject: (token: string, id: string) => fetchJson<ProjectDto>(`/projects/${id}`, { method: 'GET' }, token),
  createProject: (token: string, body: unknown) =>
    fetchJson<ProjectDto>('/projects', { method: 'POST', body: JSON.stringify(body) }, token),
  updateProject: (token: string, id: string, body: unknown) =>
    fetchJson<ProjectDto>(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(body) }, token),
  archiveProject: (token: string, id: string) =>
    fetchJson<ProjectDto>(`/projects/${id}/archive`, { method: 'PATCH' }, token),
  listCards: (token: string) => fetchJson<readonly CardDto[]>('/cards', { method: 'GET' }, token),
  getCard: (token: string, id: string) =>
    fetchJson<CardDetailDto>(`/cards/${id}`, { method: 'GET' }, token),
  createCard: (token: string, body: unknown) =>
    fetchJson<CardDto>('/cards', { method: 'POST', body: JSON.stringify(body) }, token),
  updateCard: (token: string, id: string, body: unknown) =>
    fetchJson<CardDto>(`/cards/${id}`, { method: 'PUT', body: JSON.stringify(body) }, token),
  changeCardStatus: (token: string, id: string, body: unknown) =>
    fetchJson<CardDto>(`/cards/${id}/status`, { method: 'PATCH', body: JSON.stringify(body) }, token),
  reopenCard: (token: string, id: string) =>
    fetchJson<CardDto>(`/cards/${id}/reopen`, { method: 'PATCH' }, token),
  addComment: (token: string, id: string, body: unknown) =>
    fetchJson(`/cards/${id}/comments`, { method: 'POST', body: JSON.stringify(body) }, token),
  listUsers: (token: string) => fetchJson<readonly UserDto[]>('/users', { method: 'GET' }, token),
  updateUser: (token: string, id: string, body: unknown) =>
    fetchJson<UserDto>(`/users/${id}`, { method: 'PUT', body: JSON.stringify(body) }, token),
  deleteUser: (token: string, id: string) =>
    fetchJson<void>(`/users/${id}`, { method: 'DELETE' }, token),
  promoteUser: (token: string, id: string) =>
    fetchJson<void>(`/admin/users/${id}/promote`, { method: 'PATCH' }, token),
  revokeUser: (token: string, id: string) =>
    fetchJson<void>(`/admin/users/${id}/revoke`, { method: 'PATCH' }, token),
};
