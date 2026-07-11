import Redis from 'ioredis';
import { env } from '../config/env';
import { logger } from '../utils/logger';

export const redis = new Redis(env.REDIS_URL, { lazyConnect: true, maxRetriesPerRequest: 2 });

redis.on('error', (error) => logger.warn({ error }, 'Redis connection issue'));

export async function connectRedis() {
  if (redis.status === 'wait') {
    await redis.connect().catch((error) => logger.warn({ error }, 'Redis disabled for this run'));
  }
}

