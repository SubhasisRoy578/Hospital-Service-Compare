import { Router } from 'express';
import { Role } from '@prisma/client';
import { AdminController } from '../controllers/admin.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const controller = new AdminController();
export const adminRouter = Router();

adminRouter.use(authenticate, authorize([Role.PLATFORM_ADMIN]));
adminRouter.get('/metrics', controller.metrics);
adminRouter.get('/users', controller.usersList);
adminRouter.get('/hospital-verification', controller.hospitalVerification);

