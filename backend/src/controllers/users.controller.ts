import type { NextFunction, Request, Response } from 'express';
import { UserRepository } from '../repositories/user.repository';
import { updateProfileSchema } from '../validators/auth.validator';
import { userToDto } from '../utils/mappers';
import { AppError } from '../errors/app-error';

export class UsersController {
  public constructor(private readonly users: UserRepository) {}

  public list = async (_request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const users = await this.users.findAll();
      response.status(200).json(users.map(userToDto));
    } catch (error) {
      next(error);
    }
  };

  public getById = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await this.users.findById(request.params.id);
      if (!user) {
        throw new AppError('User not found', 404, 'USER_NOT_FOUND');
      }

      response.status(200).json(userToDto(user));
    } catch (error) {
      next(error);
    }
  };

  public update = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const actor = request.auth;
      if (!actor) {
        throw new AppError('Unauthorized', 401, 'UNAUTHORIZED');
      }

      const targetId = request.params.id;
      if (actor.id !== targetId && !actor.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      const input = updateProfileSchema.parse(request.body);
      const user = await this.users.findById(targetId);
      if (!user) {
        throw new AppError('User not found', 404, 'USER_NOT_FOUND');
      }

      if (input.name !== undefined) {
        user.name = input.name.trim();
      }

      if (input.image !== undefined) {
        user.image = input.image;
      }

      const saved = await this.users.save(user);
      response.status(200).json(userToDto(saved));
    } catch (error) {
      next(error);
    }
  };

  public remove = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const actor = request.auth;
      if (!actor?.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      const user = await this.users.findById(request.params.id);
      if (!user) {
        throw new AppError('User not found', 404, 'USER_NOT_FOUND');
      }

      await this.users.remove(user);
      response.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
