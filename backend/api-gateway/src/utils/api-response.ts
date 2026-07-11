import { Response } from 'express';

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
};

export function ok<T>(res: Response, data: T, meta?: PaginationMeta) {
  return res.json({ success: true, data, meta });
}

export function created<T>(res: Response, data: T) {
  return res.status(201).json({ success: true, data });
}

export function fail(res: Response, status: number, message: string, details?: unknown) {
  return res.status(status).json({ success: false, error: { message, details } });
}

