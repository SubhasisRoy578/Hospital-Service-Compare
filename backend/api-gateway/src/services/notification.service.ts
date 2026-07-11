import { logger } from '../utils/logger';

export class NotificationService {
  async sendBookingConfirmation(bookingId: string) {
    logger.info({ bookingId }, 'Booking confirmation queued');
    return { queued: true };
  }

  async listNotifications(userId: string) {
    return [
      { id: 'n1', userId, message: 'Your appointment was confirmed.', read: false },
      { id: 'n2', userId, message: 'A lower price is available nearby.', read: false }
    ];
  }
}

