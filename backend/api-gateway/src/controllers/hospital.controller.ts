import { Request, Response } from 'express';
import { HospitalRepository } from '../repositories/hospital.repository';
import { ok } from '../utils/api-response';
import { HttpError } from '../utils/http-error';

export class HospitalController {
  constructor(private readonly hospitals = new HospitalRepository()) {}

  list = async (req: Request, res: Response) => {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 20);
    return ok(res, await this.hospitals.list(page, limit), { page, limit, total: 0 });
  };

  details = async (req: Request, res: Response) => {
    const hospital = await this.hospitals.findById(req.params.id);
    if (!hospital) throw new HttpError(404, 'Hospital not found.');
    return ok(res, hospital);
  };
}

