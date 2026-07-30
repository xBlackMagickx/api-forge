import dotenv from 'dotenv';
dotenv.config();
export const config = {
  port: parseInt(process.env.PORT || '4000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  isDev: process.env.NODE_ENV === 'development',
  jwt: { secret: process.env.JWT_SECRET || 'dev-secret', expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
  cors: { origin: process.env.CORS_ORIGIN || 'http://localhost:3000' },
  logging: { level: process.env.LOG_LEVEL || 'debug' },
};
