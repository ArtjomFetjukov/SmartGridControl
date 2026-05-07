import { loginUser, registerUser } from '../services/auth.service.js';

export async function register(req, res, next) {
  try { res.status(201).json(await registerUser(req.body)); } catch (e) { next(e); }
}
export async function login(req, res, next) {
  try { res.json(await loginUser(req.body)); } catch (e) { next(e); }
}
export function me(req, res) {
  res.json({ id: req.user.id, name: req.user.name, email: req.user.email, role: req.user.role });
}
