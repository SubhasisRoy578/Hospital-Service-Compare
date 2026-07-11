import { Request, Response } from 'express';
import { BookingRepository } from '../repositories/booking.repository';
import { ok } from '../utils/api-response';

export class HospitalDashboardController {
  constructor(private readonly bookings = new BookingRepository()) {}

  bookingsList = async (req: Request, res: Response) => {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 20);
    return ok(res, await this.bookings.listForHospital(req.params.hospitalId, page, limit), { page, limit, total: 0 });
  };

  analytics = async (_req: Request, res: Response) => ok(res, { bookingsToday: 42, occupancy: 0.72, revenue: 18000 });
}

