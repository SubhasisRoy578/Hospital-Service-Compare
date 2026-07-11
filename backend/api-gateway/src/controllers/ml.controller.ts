import { Request, Response } from 'express';
import { MlPlaceholderService } from '../services/ml-placeholder.service';
import { ok } from '../utils/api-response';

export class MlController {
  constructor(private readonly ml = new MlPlaceholderService()) {}

  price = async (req: Request, res: Response) => ok(res, { price: await this.ml.predictPrice(req.body) });
  waitingTime = async (req: Request, res: Response) => ok(res, { waitingTime: await this.ml.predictWaitingTime(req.body) });
  recommendation = async (req: Request, res: Response) => ok(res, { score: await this.ml.recommendationScore(req.body) });
  demand = async (_req: Request, res: Response) => ok(res, { forecast: await this.ml.forecastDemand() });
}
