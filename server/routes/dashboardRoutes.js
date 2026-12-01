import express from 'express';
import { getStats } from '../controllers/dashboardController.js';
import { protect } from '../middleware/auth.js';
const router = express.Router();
router.get('/', protect, getStats);
router.get('/stats', protect, getStats);
export default router;
