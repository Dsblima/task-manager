import { DataSource, Repository } from 'typeorm';
import { CommentEntity } from '../entities/index.js';

export class CommentRepository {
  private readonly repository: Repository<CommentEntity>;

  public constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(CommentEntity);
  }

  public findByCardId(cardId: string): Promise<CommentEntity[]> {
    return this.repository.find({
      where: { cardId },
      relations: { author: true, card: true },
      order: { createdAt: 'ASC' },
    });
  }

  public save(comment: CommentEntity): Promise<CommentEntity> {
    return this.repository.save(comment);
  }
}

