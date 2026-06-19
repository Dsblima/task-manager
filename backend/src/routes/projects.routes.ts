import { Router } from 'express';
import type { ProjectsController } from '../controllers/projects.controller.js';
import { authenticateRequest, requireAdmin } from '../middleware/auth.middleware.js';

export function createProjectsRouter(controller: ProjectsController): Router {
  const router = Router();

  router.get('/', authenticateRequest, controller.list);
  router.post('/', authenticateRequest, requireAdmin, controller.create);
  router.get('/:id', authenticateRequest, controller.getById);
  router.put('/:id', authenticateRequest, requireAdmin, controller.update);
  router.patch('/:id/archive', authenticateRequest, requireAdmin, controller.archive);

  return router;
}

