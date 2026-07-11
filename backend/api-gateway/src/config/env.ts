import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config({ path: '../.env.example' });
dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().default('postgresql://postgres:postgres@localhost:5432/hospital_compare?schema=public'),
  REDIS_URL: z.string().default('redis://localhost:6379'),
  JWT_ACCESS_SECRET: z.string().default('change-me-access-secret'),
  JWT_REFRESH_SECRET: z.string().default('change-me-refresh-secret'),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
  GOOGLE_MAPS_API_KEY: z.string().optional().default(''),
  GOOGLE_MAPS_BASE_URL: z.string().default('https://places.googleapis.com/v1'),
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(60000),
  RATE_LIMIT_MAX: z.coerce.number().default(120),
  ML_SERVICE_URL: z.string().default('http://localhost:8000')
});

export const env = envSchema.parse(process.env);

