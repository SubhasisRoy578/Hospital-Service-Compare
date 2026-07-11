import { z } from 'zod';
import { paginationQuery } from './common.validators';

export const searchSchema = z.object({
  query: paginationQuery.extend({
    q: z.string().min(1),
    lat: z.coerce.number().optional(),
    lng: z.coerce.number().optional(),
    sortBy: z.enum(['nearest', 'cheapest', 'highest-rated', 'earliest-slot', 'best-value']).default('best-value'),
    distanceKm: z.coerce.number().optional(),
    minRating: z.coerce.number().optional(),
    maxPrice: z.coerce.number().optional(),
    insurance: z.string().optional(),
    open24x7: z.coerce.boolean().optional(),
    emergency: z.coerce.boolean().optional(),
    wheelchairAccessible: z.coerce.boolean().optional()
  })
});

export const analyzeSearchSchema = z.object({
  body: z.object({
    query: z.string().min(1)
  })
});

