import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  async sendBookingConfirmation(email: string, phone: string | undefined, bookingId: string) {
    this.logger.log({ email, phone, bookingId }, 'Booking confirmation notification queued');
    return { emailQueued: Boolean(email), smsQueued: Boolean(phone) };
  }
}

