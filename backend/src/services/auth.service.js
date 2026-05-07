import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, NotificationSetting } from '../config/database.js';
import { env } from '../config/env.js';

export async function registerUser({ name, email, password, role = 'USER' }) {
  const existing = await User.findOne({ where: { email } });
  if (existing) throw Object.assign(new Error('Email already registered'), { status: 409 });
  const passwordHash = await bcrypt.hash(password, 12);
  const count = await User.count();
  const user = await User.create({ name, email, passwordHash, role: count === 0 ? 'MASTER' : role });
  await NotificationSetting.create({ UserId: user.id });
  return createAuthResponse(user);
}

export async function loginUser({ email, password }) {
  const user = await User.findOne({ where: { email } });
  if (!user || !user.isActive) throw Object.assign(new Error('Invalid credentials'), { status: 401 });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw Object.assign(new Error('Invalid credentials'), { status: 401 });
  return createAuthResponse(user);
}

function createAuthResponse(user) {
  const token = jwt.sign({ id: user.id, role: user.role }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
  return { token, user: publicUser(user) };
}

export function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role, isActive: user.isActive };
}
