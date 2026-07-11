import { Request, Response } from 'express';
import { ReviewRepository } from '../repositories/review.repository';
import { created, ok } from '../utils/api-response';

export class ReviewController {
  constructor(private readonly reviews = new ReviewRepository()) {}

  create = async (req: Request, res: Response) => created(res, await this.reviews.create({ ...req.body, userId: req.user!.id }));

  listByHospital = async (req: Request, res: Response) => {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 20);
    return ok(res, await this.reviews.listByHospital(req.params.id, page, limit), { page, limit, total: 0 });
  };
}

