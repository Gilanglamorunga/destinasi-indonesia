import express from 'express';
import {
  getAllCultures,
  getCultureById,
  createCulture,
  updateCulture,
  deleteCulture
} from '../controllers/cultureController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getAllCultures);
router.get('/:id', getCultureById);

// Protected Admin routes
router.post('/', verifyToken, requireAdmin, upload.single('image'), createCulture);
router.put('/:id', verifyToken, requireAdmin, upload.single('image'), updateCulture);
router.delete('/:id', verifyToken, requireAdmin, deleteCulture);

export default router;
