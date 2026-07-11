import bcrypt from 'bcryptjs';
import { UserRepository } from '../repositories/user.repository';
import { HttpError } from '../utils/http-error';
import { TokenService } from './token.service';

export class AuthService {
  constructor(private readonly users = new UserRepository(), private readonly tokens = new TokenService()) {}

  async register(input: { name: string; email: string; phone?: string; password: string }) {
    const existing = await this.users.findByEmail(input.email);
    if (existing) throw new HttpError(409, 'This email is already registered.');

    const passwordHash = await bcrypt.hash(input.password, 12);
    const user = await this.users.create({ name: input.name, email: input.email, phone: input.phone, passwordHash });
    return this.toAuthResponse(user);
  }

  async login(input: { email: string; password: string }) {
    const user = await this.users.findByEmail(input.email);
    if (!user) throw new HttpError(401, 'Email or password is wrong.');
    const valid = await bcrypt.compare(input.password, user.passwordHash);
    if (!valid) throw new HttpError(401, 'Email or password is wrong.');
    return this.toAuthResponse(user);
  }

  async refresh(refreshToken: string) {
    const payload = this.tokens.verifyRefreshToken(refreshToken);
    const user = await this.users.findById(payload.sub);
    if (!user) throw new HttpError(401, 'Please log in again.');
    return this.toAuthResponse(user);
  }

  private toAuthResponse(user: { id: string; email: string; name: string; role: any }) {
    return {
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
      accessToken: this.tokens.signAccessToken(user),
      refreshToken: this.tokens.signRefreshToken(user)
    };
  }
}

