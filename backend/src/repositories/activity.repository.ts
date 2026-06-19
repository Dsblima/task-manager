import { DataSource, Repository } from 'typeorm';
import { ActivityEntryEntity } from '../entities/index.js';

export class ActivityRepository {
  private readonly repository: Repository<ActivityEntryEntity>;

  public constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(ActivityEntryEntity);
  }

  public findByEntity(entityId: string): Promise<ActivityEntryEntity[]> {
    return this.repository.find({
      where: { entityId },
      relations: { actor: true, card: true },
      order: { createdAt: 'ASC' },
    });
  }

  public save(entry: ActivityEntryEntity): Promise<ActivityEntryEntity> {
    return this.repository.save(entry);
  }
}

