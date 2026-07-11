import { Request, Response } from 'express';
import { HealthcareSearchEngineService } from '../services/healthcare-search-engine.service';
import { ComparisonService } from '../services/comparison.service';
import { ok } from '../utils/api-response';

export class SearchController {
  constructor(private readonly engine = new HealthcareSearchEngineService(), private readonly comparison = new ComparisonService()) {}

  analyze = async (req: Request, res: Response) => ok(res, await this.engine.analyze(req.body.query));

  search = async (req: Request, res: Response) => {
    const query = req.query as any;
    const result = await this.comparison.search(query);
    return ok(res, result.results, { page: query.page, limit: query.limit, total: result.total });
  };
}

