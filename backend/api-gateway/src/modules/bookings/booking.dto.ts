import { IsISO8601, IsString } from 'class-validator';

export class CreateBookingDto {
  @IsString()
  userId!: string;

  @IsString()
  serviceId!: string;

  @IsISO8601()
  slotTime!: string;
}

export class RescheduleBookingDto {
  @IsISO8601()
  slotTime!: string;
}

