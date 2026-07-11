import { Router } from 'express';
import { Role } from '@prisma/client';
import { HospitalDashboardController } from '../controllers/hospital-dashboard.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const controller = new HospitalDashboardController();
export const hospitalDashboardRouter = Router();

hospitalDashboardRouter.use(authenticate, authorize([Role.HOSPITAL_ADMIN, Role.PLATFORM_ADMIN]));
hospitalDashboardRouter.get('/:hospitalId/bookings', controller.bookingsList);
hospitalDashboardRouter.get('/:hospitalId/analytics', controller.analytics);

