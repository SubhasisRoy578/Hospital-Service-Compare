import { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';
import { fail } from '../utils/api-response';
import { HttpError } from '../utils/http-error';
import { logger } from '../utils/logger';

export const errorMiddleware: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    return fail(res, 400, 'Request validation failed.', error.flatten());
  }

  if (error instanceof HttpError) {
    return fail(res, error.statusCode, error.message, error.details);
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return fail(res, 400, 'Database request failed.', { code: error.code });
  }

  logger.error({ error }, 'Unhandled error');
  return fail(res, 500, 'Something went wrong.');
};

