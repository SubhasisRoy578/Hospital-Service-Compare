import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PaymentService } from './payment.service';

@ApiTags('Payments')
@Controller('payments')
export class PaymentController {
  constructor(private readonly payments: PaymentService) {}

  @Post('create-intent')
  createIntent(@Body() body: { bookingId: string; amount: number; method: string }) {
    return this.payments.createIntent(body);
  }

  @Get('confirm')
  confirm(@Query('transactionId') transactionId: string) {
    return this.payments.confirm(transactionId);
  }

  @Post('refund')
  refund(@Body() body: { transactionId: string }) {
    return this.payments.refund(body.transactionId);
  }

  @Get('history')
  history(@Query('userId') userId: string) {
    return this.payments.history(userId);
  }
}

