import { DataSource, Repository } from 'typeorm';
import { ProjectEntity } from '../entities/index.js';

export class ProjectRepository {
  private readonly repository: Repository<ProjectEntity>;

  public constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(ProjectEntity);
  }

  public findAll(): Promise<ProjectEntity[]> {
    return this.repository.find({ order: { createdAt: 'DESC' } });
  }

  public findById(id: string): Promise<ProjectEntity | null> {
    return this.repository.findOne({
      where: { id },
      relations: { cards: true, memberships: { user: true } },
    });
  }

  public save(project: ProjectEntity): Promise<ProjectEntity> {
    return this.repository.save(project);
  }
}

