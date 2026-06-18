import type { NextFunction, Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { loginSchema, registerSchema, updateProfileSchema } from '../validators/auth.validator';
import { userToDto } from '../utils/mappers';

export class AuthController {
  public constructor(private readonly authService: AuthService) {}

  public register = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const input = registerSchema.parse(request.body);
      const result = await this.authService.register(input);
      response.status(201).json(result);
    } catch (error) {
      next(error);
    }
  };

  public login = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const input = loginSchema.parse(request.body);
      const result = await this.authService.login(input);
      response.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  public me = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const auth = request.auth;
      if (!auth) {
        response.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const user = await this.authService.me(auth.id);
      response.status(200).json(user);
    } catch (error) {
      next(error);
    }
  };

  public updateProfile = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const auth = request.auth;
      if (!auth) {
        response.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const input = updateProfileSchema.parse(request.body);
      const user = await this.authService.updateProfile(auth.id, input);
      response.status(200).json(user);
    } catch (error) {
      next(error);
    }
  };
}

