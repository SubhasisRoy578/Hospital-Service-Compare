import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard } from '@nestjs/throttler';
import { LoggerModule } from 'nestjs-pino';
import { AuthController } from './modules/auth/auth.controller';
import { AuthService } from './modules/auth/auth.service';
import { HospitalController } from './modules/hospitals/hospital.controller';
import { HospitalService } from './modules/hospitals/hospital.service';
import { CatalogService } from './modules/services/catalog.service';
import { ServicesController } from './modules/services/services.controller';
import { BookingController } from './modules/bookings/booking.controller';
import { BookingService } from './modules/bookings/booking.service';
import { PaymentController } from './modules/payments/payment.controller';
import { PaymentService } from './modules/payments/payment.service';
import { MlController } from './modules/ml/ml.controller';
import { MlService } from './modules/ml/ml.service';
import { HealthController } from './modules/health/health.controller';
import { RedisLockService } from './shared/redis-lock.service';
import { DataStore } from './shared/data-store';
import { ClerkAuthGuard } from './shared/clerk-auth.guard';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 120 }]),
    LoggerModule.forRoot({ pinoHttp: { level: process.env.NODE_ENV === 'production' ? 'info' : 'debug' } })
  ],
  controllers: [
    AuthController,
    HospitalController,
    ServicesController,
    BookingController,
    PaymentController,
    MlController,
    HealthController
  ],
  providers: [
    AuthService,
    HospitalService,
    CatalogService,
    BookingService,
    PaymentService,
    MlService,
    RedisLockService,
    DataStore,
    ClerkAuthGuard,
    { provide: APP_GUARD, useClass: ThrottlerGuard }
  ]
})
export class AppModule {}
