import { Injectable, Logger } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisLockService {
  private readonly logger = new Logger(RedisLockService.name);
  private readonly redis?: Redis;
  private readonly memoryLocks = new Set<string>();

  constructor() {
    if (process.env.REDIS_HOST) {
      this.redis = new Redis({ host: process.env.REDIS_HOST, port: Number(process.env.REDIS_PORT ?? 6379) });
    }
  }

  async withLock<T>(key: string, seconds: number, action: () => Promise<T>): Promise<T> {
    const lockKey = `lock:${key}`;
    const locked = await this.acquire(lockKey, seconds);
    if (!locked) {
      throw new Error('This time slot is being booked by someone else.');
    }
    try {
      return await action();
    } finally {
      await this.release(lockKey);
    }
  }

  private async acquire(key: string, seconds: number): Promise<boolean> {
    if (!this.redis) {
      if (this.memoryLocks.has(key)) return false;
      this.memoryLocks.add(key);
      return true;
    }
    const result = await this.redis.set(key, '1', 'EX', seconds, 'NX');
    return result === 'OK';
  }

  private async release(key: string): Promise<void> {
    if (!this.redis) {
      this.memoryLocks.delete(key);
      return;
    }
    try {
      await this.redis.del(key);
    } catch (error) {
      this.logger.warn({ error }, 'Could not release Redis lock');
    }
  }
}

