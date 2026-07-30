import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';
export interface AuthRequest extends Request { userId?: string; userEmail?: string; }
export function authenticate(req: AuthRequest, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) return next({ status: 401, message: 'Authentication required' });
  try {
    const decoded = jwt.verify(authHeader.substring(7), config.jwt.secret) as { userId: string; email: string };
    req.userId = decoded.userId; req.userEmail = decoded.email; next();
  } catch { next({ status: 401, message: 'Invalid token' }); }
}
