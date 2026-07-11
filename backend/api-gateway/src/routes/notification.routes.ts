import { Router } from 'express';
import { NotificationController } from '../controllers/notification.controller';
import { authenticate } from '../middlewares/auth.middleware';

const controller = new NotificationController();
export const notificationRouter = Router();

notificationRouter.get('/', authenticate, controller.list);

