import express from 'express';
import {
  getAllProvinces,
  getProvinceById,
  createProvince,
  updateProvince,
  deleteProvince
} from '../controllers/provinceController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getAllProvinces);
router.get('/:id', getProvinceById);

// Protected Admin routes
router.post('/', verifyToken, requireAdmin, upload.single('image'), createProvince);
router.put('/:id', verifyToken, requireAdmin, upload.single('image'), updateProvince);
router.delete('/:id', verifyToken, requireAdmin, deleteProvince);

export default router;
