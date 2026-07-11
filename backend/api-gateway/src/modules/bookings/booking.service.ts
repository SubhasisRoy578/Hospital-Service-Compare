import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import QRCode from 'qrcode';
import { v4 as uuid } from 'uuid';
import { DataStore } from '../../shared/data-store';
import { RedisLockService } from '../../shared/redis-lock.service';
import { CreateBookingDto } from './booking.dto';

@Injectable()
export class BookingService {
  constructor(
    private readonly store: DataStore,
    private readonly locks: RedisLockService,
  ) {}

  async create(dto: CreateBookingDto) {
    return this.locks.withLock(
      `${dto.serviceId}:${dto.slotTime}`,
      10,
      async () => {
        const existing = this.store.bookings.find(
          (booking) =>
            booking.serviceId === dto.serviceId &&
            booking.slotTime === dto.slotTime &&
            booking.status === 'confirmed',
        );

        if (existing) {
          throw new ConflictException('This time slot is already taken.');
        }

        const id = uuid();

        const qrCode = await QRCode.toDataURL(
          JSON.stringify({
            bookingId: id,
            serviceId: dto.serviceId,
          }),
        );

        const booking = {
          id,
          userId: dto.userId,
          serviceId: dto.serviceId,
          slotTime: dto.slotTime,
          status: 'confirmed' as const,
          qrCode,
        };

        this.store.bookings.push(booking);

        return {
          ...booking,
          notificationQueued: true,
        };
      },
    );
  }

  get(id: string) {
    const booking = this.store.bookings.find((item) => item.id === id);

    if (!booking) {
      throw new NotFoundException('Booking was not found.');
    }

    return booking;
  }

  cancel(id: string) {
    const booking = this.get(id);

    booking.status = 'cancelled';

    return {
      ...booking,
      refundStarted: true,
    };
  }

  reschedule(id: string, slotTime: string) {
    const booking = this.get(id);

    booking.slotTime = slotTime;
    booking.status = 'rescheduled';

    return {
      ...booking,
      notificationQueued: true,
    };
  }
}