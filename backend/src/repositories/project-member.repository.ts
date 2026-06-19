import { DataSource, Repository } from 'typeorm';
import { ProjectMemberEntity } from '../entities/index.js';

export class ProjectMemberRepository {
  private readonly repository: Repository<ProjectMemberEntity>;

  public constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(ProjectMemberEntity);
  }

  public findByProjectId(projectId: string): Promise<ProjectMemberEntity[]> {
    return this.repository.find({
      where: { projectId },
      relations: { user: true, project: true },
    });
  }

  public findByUserId(userId: string): Promise<ProjectMemberEntity[]> {
    return this.repository.find({
      where: { userId },
      relations: { user: true, project: true },
    });
  }

  public save(membership: ProjectMemberEntity): Promise<ProjectMemberEntity> {
    return this.repository.save(membership);
  }

  public remove(membership: ProjectMemberEntity): Promise<ProjectMemberEntity> {
    return this.repository.remove(membership);
  }
}

