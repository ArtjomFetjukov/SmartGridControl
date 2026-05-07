import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../config/database.js';

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'Missing token' });
    const payload = jwt.verify(token, env.jwtSecret);
    const user = await User.findByPk(payload.id);
    if (!user || !user.isActive) return res.status(401).json({ message: 'Inactive or missing user' });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

export function requireMaster(req, res, next) {
  if (req.user?.role !== 'MASTER') return res.status(403).json({ message: 'Master role required' });
  next();
}
