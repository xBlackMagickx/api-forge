import { Router, Response } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate';
import { authLimiter } from '../middleware/rateLimiter';
import { authenticate, AuthRequest } from '../middleware/auth';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { config } from '../config';
export const authRouter = Router();
const users: Array<{ id: string; email: string; passwordHash: string; name: string }> = [];
let idCounter = 1;
authRouter.post('/register', authLimiter, validate(z.object({ email: z.string().email(), password: z.string().min(8), name: z.string().min(1) })), async (req, res: Response) => {
  const { email, password, name } = req.body;
  if (users.find(u => u.email === email)) return res.status(409).json({ success: false, error: 'Email already registered' });
  const passwordHash = await bcrypt.hash(password, 12);
  const user = { id: String(idCounter++), email, passwordHash, name };
  users.push(user);
  const token = jwt.sign({ userId: user.id, email: user.email }, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
  res.status(201).json({ success: true, data: { user: { id: user.id, email: user.email, name: user.name }, token } });
});
authRouter.post('/login', authLimiter, validate(z.object({ email: z.string().email(), password: z.string() })), async (req, res: Response) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) return res.status(401).json({ success: false, error: 'Invalid credentials' });
  const token = jwt.sign({ userId: user.id, email: user.email }, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
  res.json({ success: true, data: { user: { id: user.id, email: user.email, name: user.name }, token } });
});
authRouter.get('/me', authenticate, (req: AuthRequest, res: Response) => {
  const user = users.find(u => u.id === req.userId);
  if (!user) return res.status(404).json({ success: false, error: 'User not found' });
  res.json({ success: true, data: { id: user.id, email: user.email, name: user.name } });
});
