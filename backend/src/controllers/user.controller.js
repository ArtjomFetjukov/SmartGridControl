import { User } from '../config/database.js';
import { publicUser, registerUser } from '../services/auth.service.js';
export async function listUsers(req, res, next) {
  try { res.json((await User.findAll()).map(publicUser)); } catch (e) { next(e); }
}
export async function createUser(req, res, next) {
  try { res.status(201).json(await registerUser(req.body)); } catch (e) { next(e); }
}
export async function updateUser(req, res, next) {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await user.update(req.body);
    res.json(publicUser(user));
  } catch (e) { next(e); }
}
