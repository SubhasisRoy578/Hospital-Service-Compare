import { Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';

@Injectable()
export class PaymentService {
  private readonly payments: Array<{ bookingId: string; amount: number; status: string; transactionId: string; risk: string }> = [];

  createIntent(input: { bookingId: string; amount: number; method: string }) {
    const transactionId = `txn_${uuid()}`;
    const risk = input.amount > 2000 ? 'review' : 'low';
    this.payments.push({ bookingId: input.bookingId, amount: input.amount, status: 'requires_3d_secure', transactionId, risk });
    return {
      transactionId,
      provider: input.method === 'paypal' ? 'paypal' : 'stripe',
      status: 'requires_3d_secure',
      clientSecret: `client_${transactionId}`,
      fraudRisk: risk
    };
  }

  confirm(transactionId: string) {
    const payment = this.payments.find((item) => item.transactionId === transactionId);
    if (payment) payment.status = 'paid';
    return { transactionId, status: payment?.status ?? 'not_found' };
  }

  refund(transactionId: string) {
    const payment = this.payments.find((item) => item.transactionId === transactionId);
    if (payment) payment.status = 'refunded';
    return { transactionId, status: payment?.status ?? 'not_found' };
  }

  history(_userId: string) {
    return this.payments;
  }
}

