import { apiClient } from './apiClient';
import type { AuthResultDto, UserDto } from '../types/domain';

export interface AuthCredentials {
  readonly email: string;
  readonly password: string;
}

export interface RegisterInput extends AuthCredentials {
  readonly name: string;
  readonly image?: string | null;
}

export interface UpdateProfileInput {
  readonly name?: string;
  readonly image?: string | null;
}

export const authService = {
  register: (input: RegisterInput) => apiClient.register(input),
  login: (input: AuthCredentials) => apiClient.login(input),
  me: (token: string) => apiClient.me(token),
  updateMe: (token: string, input: UpdateProfileInput) => apiClient.updateMe(token, input),
};

