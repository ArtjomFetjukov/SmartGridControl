import { Router } from 'express';
import { savings } from '../controllers/report.controller.js';
import { requireAuth } from '../middleware/auth.js';
const router = Router();
router.use(requireAuth);
router.get('/savings', savings);
export default router;
