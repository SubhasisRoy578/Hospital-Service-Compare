import { Router } from 'express';
import { BookingController } from '../controllers/booking.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createBookingSchema } from '../validators/booking.validators';

const controller = new BookingController();
export const bookingRouter = Router();

bookingRouter.use(authenticate);
bookingRouter.post('/', validate(createBookingSchema), controller.create);
bookingRouter.get('/history', controller.history);

