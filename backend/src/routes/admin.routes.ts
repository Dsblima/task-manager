import { Router } from 'express';
import type { AdminController } from '../controllers/admin.controller.js';
import { authenticateRequest, requireAdmin } from '../middleware/auth.middleware.js';

export function createAdminRouter(controller: AdminController): Router {
  const router = Router();

  router.patch('/users/:id/promote', authenticateRequest, requireAdmin, controller.promote);
  router.patch('/users/:id/revoke', authenticateRequest, requireAdmin, controller.revoke);
  router.delete('/users/:id', authenticateRequest, requireAdmin, controller.remove);
  router.patch('/projects/:id/archive', authenticateRequest, requireAdmin, controller.archiveProject);
  router.patch('/cards/:id/reopen', authenticateRequest, requireAdmin, controller.reopenCard);

  return router;
}

