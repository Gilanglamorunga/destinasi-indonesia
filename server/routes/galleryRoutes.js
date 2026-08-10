import express from 'express';
import {
  getAllGallery,
  getGalleryById,
  createGallery,
  updateGallery,
  deleteGallery
} from '../controllers/galleryController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getAllGallery);
router.get('/:id', getGalleryById);

// Protected Admin routes
router.post('/', verifyToken, requireAdmin, upload.single('image'), createGallery);
router.put('/:id', verifyToken, requireAdmin, upload.single('image'), updateGallery);
router.delete('/:id', verifyToken, requireAdmin, deleteGallery);

export default router;
