import { Router } from 'express';
import type { CardsController } from '../controllers/cards.controller.js';
import { authenticateRequest, requireAdmin } from '../middleware/auth.middleware.js';

export function createCardsRouter(controller: CardsController): Router {
  const router = Router();

  router.get('/', authenticateRequest, controller.list);
  router.post('/', authenticateRequest, controller.create);
  router.get('/:id', authenticateRequest, controller.getById);
  router.put('/:id', authenticateRequest, controller.update);
  router.delete('/:id', authenticateRequest, controller.remove);
  router.patch('/:id/status', authenticateRequest, controller.changeStatus);
  router.patch('/:id/reopen', authenticateRequest, requireAdmin, controller.reopen);
  router.post('/:id/comments', authenticateRequest, controller.addComment);

  return router;
}

