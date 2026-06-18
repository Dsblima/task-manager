import { apiClient } from './apiClient';

export const adminService = {
  promoteUser: (token: string, id: string) => apiClient.promoteUser(token, id),
  revokeUser: (token: string, id: string) => apiClient.revokeUser(token, id),
};
