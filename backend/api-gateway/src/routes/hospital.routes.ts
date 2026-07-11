import { Router } from 'express';
import { HospitalController } from '../controllers/hospital.controller';

const controller = new HospitalController();
export const hospitalRouter = Router();

hospitalRouter.get('/', controller.list);
hospitalRouter.get('/:id', controller.details);

