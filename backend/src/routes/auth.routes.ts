import { Router } from 'express';
import type { AuthController } from '../controllers/auth.controller';
import { authenticateRequest } from '../middleware/auth.middleware';

export function createAuthRouter(controller: AuthController): Router {
  const router = Router();

  router.post('/register', controller.register);
  router.post('/login', controller.login);
  router.get('/me', authenticateRequest, controller.me);
  router.put('/me', authenticateRequest, controller.updateProfile);

  return router;
}

