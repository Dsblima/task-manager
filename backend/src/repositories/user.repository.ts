import { DataSource, Repository } from 'typeorm';
import { UserEntity } from '../entities/index.js';

export class UserRepository {
  private readonly repository: Repository<UserEntity>;

  public constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(UserEntity);
  }

  public findAll(): Promise<UserEntity[]> {
    return this.repository.find({ order: { createdAt: 'DESC' } });
  }

  public findById(id: string): Promise<UserEntity | null> {
    return this.repository.findOne({ where: { id } });
  }

  public findByEmail(email: string): Promise<UserEntity | null> {
    return this.repository.findOne({ where: { email } });
  }

  public save(user: UserEntity): Promise<UserEntity> {
    return this.repository.save(user);
  }

  public remove(user: UserEntity): Promise<UserEntity> {
    return this.repository.remove(user);
  }
}

