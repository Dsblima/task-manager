import jwt from 'jsonwebtoken';
import type { JwtPayload } from '../types/api.js';

export class JwtService {
  public sign(payload: JwtPayload): string {
    const secret = this.getSecret();
    return jwt.sign(payload, secret, { expiresIn: '7d' });
  }

  public verify(token: string): JwtPayload {
    const secret = this.getSecret();
    const decoded = jwt.verify(token, secret) as JwtPayload;
    return decoded;
  }

  private getSecret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET is required');
    }

    return secret;
  }
}

