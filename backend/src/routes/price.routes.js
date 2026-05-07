import { Router } from 'express';
import { currentPrice, forecast } from '../controllers/price.controller.js';
import { requireAuth } from '../middleware/auth.js';
const router = Router();
router.use(requireAuth);
router.get('/current', currentPrice);
router.get('/forecast', forecast);
export default router;
