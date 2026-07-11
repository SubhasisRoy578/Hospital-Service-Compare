import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { BookingService } from './booking.service';
import { CreateBookingDto, RescheduleBookingDto } from './booking.dto';

@ApiTags('Bookings')
@Controller('bookings')
export class BookingController {
  constructor(private readonly bookings: BookingService) {}

  @Post()
  create(@Body() dto: CreateBookingDto) {
    return this.bookings.create(dto);
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.bookings.get(id);
  }

  @Put(':id/cancel')
  cancel(@Param('id') id: string) {
    return this.bookings.cancel(id);
  }

  @Put(':id/reschedule')
  reschedule(@Param('id') id: string, @Body() dto: RescheduleBookingDto) {
    return this.bookings.reschedule(id, dto.slotTime);
  }
}

