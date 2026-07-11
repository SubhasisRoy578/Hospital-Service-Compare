import { Request, Response } from 'express';
import { PricingService } from '../services/pricing.service';
import { ok } from '../utils/api-response';

export class PricingController {
  constructor(private readonly pricing = new PricingService()) {}

  estimate = async (req: Request, res: Response) => ok(res, await this.pricing.estimate(req.body));
}

