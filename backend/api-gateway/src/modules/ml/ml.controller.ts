import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { MlService } from './ml.service';

@ApiTags('ML Predictions')
@Controller('ml')
export class MlController {
  constructor(private readonly ml: MlService) {}

  @Get('predict-wait-time')
  waitTime(@Query('hospitalId') hospitalId: string, @Query('service') service: string) {
    return this.ml.waitTime(hospitalId, service);
  }

  @Get('predict-price')
  price(@Query('serviceId') serviceId: string, @Query('datetime') datetime: string) {
    return this.ml.price(serviceId, datetime);
  }

  @Get('recommend-hospitals')
  recommend(@Query('userId') userId: string) {
    return this.ml.recommend(userId);
  }

  @Get('demand-forecast')
  demand(@Query('hospitalId') hospitalId: string) {
    return this.ml.demand(hospitalId);
  }
}

