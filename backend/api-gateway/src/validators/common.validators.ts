import { z } from 'zod';

export const paginationQuery = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20)
});

export const idParams = z.object({
  id: z.string().uuid()
});

