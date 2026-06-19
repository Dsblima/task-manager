import { Router } from 'express';
import type { AuthController } from '../controllers/auth.controller.js';
import { authenticateRequest } from '../middleware/auth.middleware.js';

export function createAuthRouter(controller: AuthController): Router {
  const router = Router();

  router.post('/register', controller.register);
  router.post('/login', controller.login);
  router.get('/me', authenticateRequest, controller.me);
  router.put('/me', authenticateRequest, controller.updateProfile);

  return router;
}

