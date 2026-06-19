import { UserEntity } from '../entities/index.js';
import { AppError } from '../errors/app-error.js';
import { UserRepository } from '../repositories/user.repository.js';
import type { LoginInput, RegisterInput, UpdateProfileInput } from '../validators/auth.validator.js';
import { JwtService } from './jwt.service.js';
import { PasswordService } from './password.service.js';

export interface AuthUserDto {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly image: string | null;
  readonly isAdmin: boolean;
  readonly createdAt: string;
}

export interface AuthResult {
  readonly token: string;
  readonly user: AuthUserDto;
}

export class AuthService {
  public constructor(
    private readonly users: UserRepository,
    private readonly passwords: PasswordService,
    private readonly jwt: JwtService,
  ) {}

  public async register(input: RegisterInput): Promise<AuthResult> {
    const existing = await this.users.findByEmail(input.email);
    if (existing) {
      throw new AppError('Email already in use', 409, 'EMAIL_TAKEN');
    }
    const user = new UserEntity();
    user.name = input.name.trim();
    user.email = input.email.toLowerCase().trim();
    user.image = input.image ?? null;
    user.isAdmin = false;
    user.passwordHash = await this.passwords.hash(input.password);

    const saved = await this.users.save(user);

    return {
      token: this.jwt.sign({ sub: saved.id, email: saved.email, isAdmin: saved.isAdmin }),
      user: this.toDto(saved),
    };
  }

  public async login(input: LoginInput): Promise<AuthResult> {
    const user = await this.users.findByEmail(input.email.toLowerCase().trim());
    if (!user) {
      throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
    }

    const valid = await this.passwords.compare(input.password, user.passwordHash);
    if (!valid) {
      throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
    }

    return {
      token: this.jwt.sign({ sub: user.id, email: user.email, isAdmin: user.isAdmin }),
      user: this.toDto(user),
    };
  }

  public async me(userId: string): Promise<AuthUserDto> {
    const user = await this.users.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    return this.toDto(user);
  }

  public async updateProfile(userId: string, input: UpdateProfileInput): Promise<AuthUserDto> {
    const user = await this.users.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    if (input.name !== undefined) {
      user.name = input.name.trim();
    }

    if (input.image !== undefined) {
      user.image = input.image;
    }

    const saved = await this.users.save(user);
    return this.toDto(saved);
  }

  private toDto(user: UserEntity): AuthUserDto {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      isAdmin: user.isAdmin,
      createdAt: user.createdAt.toISOString(),
    };
  }
}

