import { Request, Response } from 'express';
import { UserRepository } from '../repositories/user.repository';
import { HospitalRepository } from '../repositories/hospital.repository';
import { ok } from '../utils/api-response';

export class AdminController {
  constructor(private readonly users = new UserRepository(), private readonly hospitals = new HospitalRepository()) {}

  metrics = async (_req: Request, res: Response) => ok(res, { users: 18420, hospitals: 320, bookings: 4260, pendingVerification: 12 });

  usersList = async (req: Request, res: Response) => {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 20);
    return ok(res, await this.users.list(page, limit), { page, limit, total: 0 });
  };

  hospitalVerification = async (_req: Request, res: Response) => ok(res, { pending: await this.hospitals.list(1, 10) });
}

