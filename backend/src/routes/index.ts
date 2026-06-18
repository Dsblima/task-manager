import { Router } from 'express';
import type { AuthController } from '../controllers/auth.controller';
import type { UsersController } from '../controllers/users.controller';
import type { ProjectsController } from '../controllers/projects.controller';
import type { CardsController } from '../controllers/cards.controller';
import type { AdminController } from '../controllers/admin.controller';
import { createAuthRouter } from './auth.routes';
import { createUsersRouter } from './users.routes';
import { createProjectsRouter } from './projects.routes';
import { createCardsRouter } from './cards.routes';
import { createAdminRouter } from './admin.routes';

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

