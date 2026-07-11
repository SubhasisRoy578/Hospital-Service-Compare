import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { v4 as uuid } from 'uuid';
import { DataStore } from '../../shared/data-store';
import { LoginDto, RegisterDto } from './auth.dto';

@Injectable()
export class AuthService {
  private readonly jwt = new JwtService();

  constructor(private readonly store: DataStore) {}

  async register(dto: RegisterDto) {
    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = { id: uuid(), email: dto.email, phone: dto.phone, passwordHash, role: 'patient' };
    this.store.users.push(user);
    return this.tokens(user.id, user.role);
  }

  async login(dto: LoginDto) {
    const user = this.store.users.find((item) => item.email === dto.email);
    if (!user) throw new UnauthorizedException('Email or password is wrong.');
    const validPassword = await bcrypt.compare(dto.password, user.passwordHash);
    if (!validPassword) throw new UnauthorizedException('Email or password is wrong.');
    return this.tokens(user.id, user.role);
  }

  refresh(refreshToken: string) {
    try {
      const payload = this.jwt.verify(refreshToken, { secret: process.env.JWT_REFRESH_SECRET ?? 'refresh-dev' });
      return this.tokens(payload.sub, payload.role);
    } catch {
      throw new UnauthorizedException('Please sign in again.');
    }
  }

  private tokens(userId: string, role: string) {
    const payload = { sub: userId, role };
    return {
      accessToken: this.jwt.sign(payload, { secret: process.env.JWT_ACCESS_SECRET ?? 'access-dev', expiresIn: '15m' }),
      refreshToken: this.jwt.sign(payload, { secret: process.env.JWT_REFRESH_SECRET ?? 'refresh-dev', expiresIn: '7d' })
    };
  }
}
