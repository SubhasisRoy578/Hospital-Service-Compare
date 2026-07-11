import { Router } from 'express';
import { MlController } from '../controllers/ml.controller';

const controller = new MlController();
export const mlRouter = Router();

mlRouter.post('/price-prediction', controller.price);
mlRouter.post('/waiting-time-prediction', controller.waitingTime);
mlRouter.post('/recommendation-score', controller.recommendation);
mlRouter.post('/demand-forecast', controller.demand);

