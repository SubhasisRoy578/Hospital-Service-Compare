import { Request, Response } from 'express';
import { BookingService } from '../services/booking.service';
import { created, ok } from '../utils/api-response';

export class BookingController {
  constructor(private readonly booking = new BookingService()) {}

  create = async (req: Request, res: Response) => created(res, await this.booking.create({ ...req.body, userId: req.user!.id }));

  history = async (req: Request, res: Response) => {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 20);
    return ok(res, await this.booking.history(req.user!.id, page, limit), { page, limit, total: 0 });
  };
}

