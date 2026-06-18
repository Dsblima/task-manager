import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/app-error';
import { ProjectService } from '../services/project.service';
import { createProjectSchema, updateProjectSchema } from '../validators/project.validator';
import { projectToDto } from '../utils/mappers';

export class ProjectsController {
  public constructor(private readonly projects: ProjectService) {}

  public list = async (_request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const projects = await this.projects.listProjects();
      response.status(200).json(projects.map(projectToDto));
    } catch (error) {
      next(error);
    }
  };

  public getById = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const project = await this.projects.getProject(request.params.id);
      response.status(200).json(projectToDto(project));
    } catch (error) {
      next(error);
    }
  };

  public create = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const auth = request.auth;
      if (!auth?.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      const input = createProjectSchema.parse(request.body);
      const project = await this.projects.createProject(auth.id, input);
      response.status(201).json(projectToDto(project));
    } catch (error) {
      next(error);
    }
  };

  public update = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const auth = request.auth;
      if (!auth?.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      const input = updateProjectSchema.parse(request.body);
      const project = await this.projects.updateProject(request.params.id, auth.id, input);
      response.status(200).json(projectToDto(project));
    } catch (error) {
      next(error);
    }
  };

  public archive = async (request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const auth = request.auth;
      if (!auth?.isAdmin) {
        throw new AppError('Forbidden', 403, 'FORBIDDEN');
      }

      const project = await this.projects.archiveProject(request.params.id, auth.id);
      response.status(200).json(projectToDto(project));
    } catch (error) {
      next(error);
    }
  };
}
