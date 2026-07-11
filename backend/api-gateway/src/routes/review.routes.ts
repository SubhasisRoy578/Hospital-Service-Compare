import { Router } from 'express';
import { ReviewController } from '../controllers/review.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createReviewSchema } from '../validators/review.validators';

const controller = new ReviewController();
export const reviewRouter = Router();

reviewRouter.get('/hospital/:id', controller.listByHospital);
reviewRouter.post('/', authenticate, validate(createReviewSchema), controller.create);

