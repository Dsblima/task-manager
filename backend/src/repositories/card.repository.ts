import { DataSource, Repository } from 'typeorm';
import { CardEntity } from '../entities/index.js';

export class CardRepository {
  private readonly repository: Repository<CardEntity>;

  public constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(CardEntity);
  }

  public findAll(): Promise<CardEntity[]> {
    return this.repository.find({
      relations: { project: true, createdBy: true, assignedTo: true },
      order: { createdAt: 'DESC' },
    });
  }

  public findById(id: string): Promise<CardEntity | null> {
    return this.repository.findOne({
      where: { id },
      relations: {
        project: true,
        createdBy: true,
        assignedTo: true,
        comments: { author: true },
        activityEntries: { actor: true },
      },
    });
  }

  public save(card: CardEntity): Promise<CardEntity> {
    return this.repository.save(card);
  }

  public remove(card: CardEntity): Promise<CardEntity> {
    return this.repository.remove(card);
  }
}
