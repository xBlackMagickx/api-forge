import winston from 'winston';
import morgan from 'morgan';
import { Request, Response, NextFunction } from 'express';
import { config } from '../config';
export const logger = winston.createLogger({
  level: config.logging.level,
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  transports: [new winston.transports.Console({ format: winston.format.combine(winston.format.colorize(), winston.format.simple()) })],
});
export function requestLogger(req: Request, res: Response, next: NextFunction) {
  morgan(config.isDev ? 'dev' : 'combined', { stream: { write: (msg: string) => logger.info(msg.trim()) } })(req, res, next);
}
