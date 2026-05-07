import { getSavingsReport } from '../services/savings.service.js';
export async function savings(req, res, next) {
  try { res.json(await getSavingsReport(req.user.id)); } catch (e) { next(e); }
}
