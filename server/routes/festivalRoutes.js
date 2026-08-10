import express from 'express';
import {
  getAllFestivals,
  getFestivalById,
  createFestival,
  updateFestival,
  deleteFestival
} from '../controllers/festivalController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getAllFestivals);
router.get('/:id', getFestivalById);

// Protected Admin routes
router.post('/', verifyToken, requireAdmin, upload.single('image'), createFestival);
router.put('/:id', verifyToken, requireAdmin, upload.single('image'), updateFestival);
router.delete('/:id', verifyToken, requireAdmin, deleteFestival);

export default router;
