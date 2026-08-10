import express from 'express';
import {
  getAllBiodiversity,
  getBiodiversityById,
  createBiodiversity,
  updateBiodiversity,
  deleteBiodiversity
} from '../controllers/biodiversityController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getAllBiodiversity);
router.get('/:id', getBiodiversityById);

// Protected Admin routes
router.post('/', verifyToken, requireAdmin, upload.single('image'), createBiodiversity);
router.put('/:id', verifyToken, requireAdmin, upload.single('image'), updateBiodiversity);
router.delete('/:id', verifyToken, requireAdmin, deleteBiodiversity);

export default router;
