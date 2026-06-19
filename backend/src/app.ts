import express, { type Express } from 'express';
import { AdminController } from './controllers/admin.controller.js';
import { AuthController } from './controllers/auth.controller.js';
import { CardsController } from './controllers/cards.controller.js';
import { ProjectsController } from './controllers/projects.controller.js';
import { UsersController } from './controllers/users.controller.js';
import { AppDataSource } from './database/data-source.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';
import { ActivityRepository } from './repositories/activity.repository.js';
import { CardRepository } from './repositories/card.repository.js';
import { CommentRepository } from './repositories/comment.repository.js';
import { ProjectMemberRepository } from './repositories/project-member.repository.js';
import { ProjectRepository } from './repositories/project.repository.js';
import { UserRepository } from './repositories/user.repository.js';
import { createApiRouter } from './routes/index.js';
import { AdminService } from './services/admin.service.js';
import { AuthService } from './services/auth.service.js';
import { CardService } from './services/card.service.js';
import { JwtService } from './services/jwt.service.js';
import { PasswordService } from './services/password.service.js';
import { ProjectService } from './services/project.service.js';

export function createApp(): Express {
  const app = express();

  app.use(express.json());
  app.use((_, response, next) => {
    response.header('Access-Control-Allow-Origin', process.env.CORS_ORIGIN ?? '*');
    response.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    response.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
    next();
  });
  app.options('*', (_, response) => {
    response.sendStatus(204);
  });

  const users = new UserRepository(AppDataSource);
  const projects = new ProjectRepository(AppDataSource);
  const memberships = new ProjectMemberRepository(AppDataSource);
  const cards = new CardRepository(AppDataSource);
  const comments = new CommentRepository(AppDataSource);
  const activities = new ActivityRepository(AppDataSource);

  const passwords = new PasswordService();
  const jwt = new JwtService();

  const authService = new AuthService(users, passwords, jwt);
  const projectService = new ProjectService(projects, memberships, users, activities);
  const cardService = new CardService(cards, projects, users, comments, activities);
  const adminService = new AdminService(users, projects, cards, activities);

  const controllers = {
    auth: new AuthController(authService),
    users: new UsersController(users),
    projects: new ProjectsController(projectService),
    cards: new CardsController(cardService),
    admin: new AdminController(adminService),
  };

  app.get('/health', (_request, response) => {
    response.json({ status: 'ok' });
  });
  app.use('/api', createApiRouter(controllers));
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

