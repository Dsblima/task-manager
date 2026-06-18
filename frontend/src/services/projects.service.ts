import { apiClient } from './apiClient';

export const projectsService = {
  list: (token: string) => apiClient.listProjects(token),
  get: (token: string, id: string) => apiClient.getProject(token, id),
  create: (token: string, body: unknown) => apiClient.createProject(token, body),
  update: (token: string, id: string, body: unknown) => apiClient.updateProject(token, id, body),
  archive: (token: string, id: string) => apiClient.archiveProject(token, id),
};

