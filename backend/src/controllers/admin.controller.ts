import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/app-error.js';
import { AdminService } from '../services/admin.service.js';

export class AdminController {
  public constructor(private readonly admin: AdminService) {}

  public promote = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      if (!request.auth?.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      await this.admin.promoteUser(String(request.params.id), String(request.auth?.id));
      response.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  public revoke = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      if (!request.auth?.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      await this.admin.revokeAdmin(String(request.params.id), String(request.auth?.id));
      response.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  public remove = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      if (!request.auth?.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      await this.admin.removeUser(String(request.params.id));
      response.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  public archiveProject = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      if (!request.auth?.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      await this.admin.archiveProject(String(request.params.id), String(request.auth?.id));
      response.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  public reopenCard = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      if (!request.auth?.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      await this.admin.reopenCard(String(request.params.id), String(request.auth?.id));
      response.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
