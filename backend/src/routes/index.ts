import { Router } from 'express';
import type { AdminController } from '../controllers/admin.controller.js';
import type { AuthController } from '../controllers/auth.controller.js';
import type { CardsController } from '../controllers/cards.controller.js';
import type { ProjectsController } from '../controllers/projects.controller.js';
import type { UsersController } from '../controllers/users.controller.js';
import { createAdminRouter } from './admin.routes.js';
import { createAuthRouter } from './auth.routes.js';
import { createCardsRouter } from './cards.routes.js';
import { createProjectsRouter } from './projects.routes.js';
import { createUsersRouter } from './users.routes.js';

export interface RouteControllers {
  readonly auth: AuthController;
  readonly users: UsersController;
  readonly projects: ProjectsController;
  readonly cards: CardsController;
  readonly admin: AdminController;
}

export function createApiRouter(controllers: RouteControllers): Router {
  const router = Router();

  router.use('/auth', createAuthRouter(controllers.auth));
  router.use('/users', createUsersRouter(controllers.users));
  router.use('/projects', createProjectsRouter(controllers.projects));
  router.use('/cards', createCardsRouter(controllers.cards));
  router.use('/admin', createAdminRouter(controllers.admin));

  return router;
}

