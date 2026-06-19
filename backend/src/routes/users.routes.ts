import { Router } from 'express';
import type { UsersController } from '../controllers/users.controller.js';
import { authenticateRequest, requireAdmin } from '../middleware/auth.middleware.js';

export function createUsersRouter(controller: UsersController): Router {
  const router = Router();

  router.get('/', authenticateRequest, requireAdmin, controller.list);
  router.get('/:id', authenticateRequest, controller.getById);
  router.put('/:id', authenticateRequest, controller.update);
  router.delete('/:id', authenticateRequest, requireAdmin, controller.remove);

  return router;
}

