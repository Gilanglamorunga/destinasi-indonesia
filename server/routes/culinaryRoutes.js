import express from 'express';
import {
  getAllCulinary,
  getCulinaryById,
  createCulinary,
  updateCulinary,
  deleteCulinary
} from '../controllers/culinaryController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getAllCulinary);
router.get('/:id', getCulinaryById);

// Protected Admin routes
router.post('/', verifyToken, requireAdmin, upload.single('image'), createCulinary);
router.put('/:id', verifyToken, requireAdmin, upload.single('image'), updateCulinary);
router.delete('/:id', verifyToken, requireAdmin, deleteCulinary);

export default router;
