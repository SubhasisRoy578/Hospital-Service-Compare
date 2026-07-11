import { Router } from 'express';
import { SearchController } from '../controllers/search.controller';
import { validate } from '../middlewares/validate.middleware';
import { analyzeSearchSchema, searchSchema } from '../validators/search.validators';

const controller = new SearchController();
export const searchRouter = Router();

/**
 * @openapi
 * /search:
 *   get:
 *     summary: Search healthcare services and compare hospitals
 */
searchRouter.get('/', validate(searchSchema), controller.search);
searchRouter.post('/analyze', validate(analyzeSearchSchema), controller.analyze);

