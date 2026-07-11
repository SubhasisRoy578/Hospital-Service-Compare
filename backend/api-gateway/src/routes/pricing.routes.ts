import { Router } from 'express';
import { z } from 'zod';
import { PricingController } from '../controllers/pricing.controller';
import { validate } from '../middlewares/validate.middleware';

const controller = new PricingController();
export const pricingRouter = Router();

pricingRouter.post('/estimate', validate(z.object({ body: z.object({ basePrice: z.number(), demandScore: z.number().optional(), insurance: z.string().optional() }) })), controller.estimate);

