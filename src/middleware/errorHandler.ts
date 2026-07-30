import { Request, Response, NextFunction } from 'express';
import { logger } from './logger';
export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  const status = err.status || 500;
  const message = err.message || 'Internal server error';
  if (status === 500) logger.error('Error:', err);
  res.status(status).json({ success: false, error: message, ...(err.errors && { errors: err.errors }) });
}
