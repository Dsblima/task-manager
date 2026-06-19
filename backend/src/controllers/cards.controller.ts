import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/app-error.js';
import { CardService } from '../services/card.service.js';
import { cardToDto, commentToDto } from '../utils/mappers.js';
import {
    addCommentSchema,
    createCardSchema,
    updateCardSchema,
    updateCardStatusSchema,
} from '../validators/card.validator.js';

export class CardsController {
  public constructor(private readonly cards: CardService) {}

  public list = async (_request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const cards = await this.cards.listCards();
      response.status(200).json(cards.map(cardToDto));
    } catch (error) {
      next(error);
    }
  };

  public getById = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const card = await this.cards.getCard(String(request.params.id));
      response.status(200).json({
        ...cardToDto(card),
        comments: card.comments.map(commentToDto),
        activityHistory: card.activityEntries.map((activity) => ({
          id: activity.id,
          entityType: activity.entityType,
          entityId: activity.entityId,
          actorId: activity.actorId,
          type: activity.type,
          details: activity.details,
          createdAt: activity.createdAt.toISOString(),
        })),
      });
    } catch (error) {
      next(error);
    }
  };

  public create = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const auth = request.auth;
      if (!auth) {
        throw new AppError('Unauthorized', 401, 'UNAUTHORIZED');
      }

      const input = createCardSchema.parse(request.body);
      const card = await this.cards.createCard(auth.id, input);
      response.status(201).json(cardToDto(card));
    } catch (error) {
      next(error);
    }
  };

  public update = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const auth = request.auth;
      if (!auth) {
        throw new AppError('Unauthorized', 401, 'UNAUTHORIZED');
      }

      const existing = await this.cards.getCard(String(request.params.id));
      if (existing.createdById !== auth.id && !auth.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      const input = updateCardSchema.parse(request.body);
      const card = await this.cards.updateCard(String(request.params.id), String(auth.id), input);
      response.status(200).json(cardToDto(card));
    } catch (error) {
      next(error);
    }
  };

  public remove = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const auth = request.auth;
      if (!auth) {
        throw new AppError('Unauthorized', 401, 'UNAUTHORIZED');
      }

      const existing = await this.cards.getCard(String(request.params.id));
      if (existing.createdById !== auth.id && !auth.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      await this.cards.deleteCard(String(request.params.id));
      response.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  public changeStatus = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const auth = request.auth;
      if (!auth) {
        throw new AppError('Unauthorized', 401, 'UNAUTHORIZED');
      }

      const input = updateCardStatusSchema.parse(request.body);
      const card = await this.cards.changeStatus(String(request.params.id), String(auth.id), input);
      response.status(200).json(cardToDto(card));
    } catch (error) {
      next(error);
    }
  };

  public reopen = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const auth = request.auth;
      if (!auth) {
        throw new AppError('Unauthorized', 401, 'UNAUTHORIZED');
      }

      const card = await this.cards.reopen(String(request.params.id), String(auth.id));
      response.status(200).json(cardToDto(card));
    } catch (error) {
      next(error);
    }
  };

  public addComment = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const auth = request.auth;
      if (!auth) {
        throw new AppError('Unauthorized', 401, 'UNAUTHORIZED');
      }

      const input = addCommentSchema.parse(request.body);
      const comment = await this.cards.addComment(String(request.params.id), String(auth.id), input);
      response.status(201).json(commentToDto(comment));
    } catch (error) {
      next(error);
    }
  };
}
