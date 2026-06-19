import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/app-error.js';
import { JwtService } from '../services/jwt.service.js';
import type { AuthenticatedUser } from '../types/api.js';

declare global {
  namespace Express {
    interface Request {
      auth?: AuthenticatedUser;
    }
  }
}

const jwtService = new JwtService();

export function authenticateRequest(
  request: Request,
  _response: Response,
  next: NextFunction,
): void {
  const authorization = request.headers.authorization;
  if (!authorization?.startsWith('Bearer ')) {
    next(new AppError('Unauthorized', 401, 'UNAUTHORIZED'));
    return;
  }

  try {
    const token = authorization.slice('Bearer '.length);
    const payload = jwtService.verify(token);
    request.auth = {
      id: payload.sub,
      email: payload.email,
      isAdmin: payload.isAdmin,
    };
    next();
  } catch {
    next(new AppError('Unauthorized', 401, 'UNAUTHORIZED'));
  }
}

export function requireAdmin(request: Request, _response: Response, next: NextFunction): void {
  if (!request.auth?.isAdmin) {
    next(new AppError('Forbidden', 403, 'FORBIDDEN'));
    return;
  }

  next();
}

