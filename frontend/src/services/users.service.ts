import { apiClient } from './apiClient';
import type { UserDto } from '../types/domain';

export const usersService = {
  list: (token: string) => apiClient.listUsers(token),
  update: (token: string, id: string, body: unknown) => apiClient.updateUser(token, id, body),
  remove: (token: string, id: string) => apiClient.deleteUser(token, id),
};

