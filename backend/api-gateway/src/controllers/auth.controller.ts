import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { created, ok } from '../utils/api-response';

export class AuthController {
  constructor(private readonly auth = new AuthService()) {}

  register = async (req: Request, res: Response) => created(res, await this.auth.register(req.body));
  login = async (req: Request, res: Response) => ok(res, await this.auth.login(req.body));
  refresh = async (req: Request, res: Response) => ok(res, await this.auth.refresh(req.body.refreshToken));
  logout = async (_req: Request, res: Response) => ok(res, { loggedOut: true });
}

