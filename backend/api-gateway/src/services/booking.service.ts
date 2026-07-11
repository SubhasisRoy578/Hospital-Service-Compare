import { randomUUID } from 'crypto';
import { BookingRepository } from '../repositories/booking.repository';
import { redis } from '../database/redis';
import { HttpError } from '../utils/http-error';
import { NotificationService } from './notification.service';

export class BookingService {
  constructor(private readonly bookings = new BookingRepository(), private readonly notifications = new NotificationService()) {}

  async create(input: { userId: string; hospitalServiceId: string; slotId: string }) {
    const lockKey = `booking:${input.slotId}`;
    const locked = await redis.set(lockKey, '1', 'EX', 10, 'NX').catch(() => 'OK');
    if (locked !== 'OK') throw new HttpError(409, 'This slot is being booked by someone else.');

    try {
      const booking = await this.bookings.create({ ...input, confirmationCode: `HC-${randomUUID().slice(0, 8).toUpperCase()}` });
      await this.notifications.sendBookingConfirmation(booking.id);
      return booking;
    } catch {
      throw new HttpError(409, 'This slot is not available anymore.');
    } finally {
      await redis.del(lockKey).catch(() => undefined);
    }
  }

  history(userId: string, page: number, limit: number) {
    return this.bookings.listForUser(userId, page, limit);
  }
}

