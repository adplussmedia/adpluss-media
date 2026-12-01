import express from 'express';
import { getPackages, createPackage, updatePackage, deletePackage } from '../controllers/packageController.js';
import { protect, optionalProtect } from '../middleware/auth.js';
const router = express.Router();
router.get('/', optionalProtect, getPackages);
router.post('/', protect, createPackage);
router.put('/:id', protect, updatePackage);
router.delete('/:id', protect, deletePackage);
export default router;
