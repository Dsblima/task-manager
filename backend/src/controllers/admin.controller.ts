import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/app-error';
import { AdminService } from '../services/admin.service';

export class AdminController {
  public constructor(private readonly admin: AdminService) {}

  public promote = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      if (!request.auth?.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      await this.admin.promoteUser(request.params.id, request.auth.id);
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

      await this.admin.revokeAdmin(request.params.id, request.auth.id);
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

      await this.admin.removeUser(request.params.id);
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

      await this.admin.archiveProject(request.params.id, request.auth.id);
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

      await this.admin.reopenCard(request.params.id, request.auth.id);
      response.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
