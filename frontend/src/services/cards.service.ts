import { apiClient } from './apiClient';

export const cardsService = {
  list: (token: string) => apiClient.listCards(token),
  get: (token: string, id: string) => apiClient.getCard(token, id),
  create: (token: string, body: unknown) => apiClient.createCard(token, body),
  update: (token: string, id: string, body: unknown) => apiClient.updateCard(token, id, body),
  changeStatus: (token: string, id: string, body: unknown) => apiClient.changeCardStatus(token, id, body),
  reopen: (token: string, id: string) => apiClient.reopenCard(token, id),
  addComment: (token: string, id: string, body: unknown) => apiClient.addComment(token, id, body),
};

