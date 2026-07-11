import { createApp } from './app';
import { env } from './config/env';
import { connectRedis } from './database/redis';
import { logger } from './utils/logger';

async function bootstrap() {
  await connectRedis();
  const app = createApp();
  app.listen(env.API_PORT, () => {
    logger.info(`Healthcare API running on http://localhost:${env.API_PORT}`);
  });
}

bootstrap().catch((error) => {
  logger.error({ error }, 'Failed to start API');
  process.exit(1);
});

