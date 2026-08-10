import express from 'express';
import {
  getAllDestinations,
  getDestinationById,
  createDestination,
  updateDestination,
  deleteDestination
} from '../controllers/destinationController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getAllDestinations);
router.get('/:id', getDestinationById);

// Protected Admin routes
router.post('/', verifyToken, requireAdmin, upload.single('image'), createDestination);
router.put('/:id', verifyToken, requireAdmin, upload.single('image'), updateDestination);
router.delete('/:id', verifyToken, requireAdmin, deleteDestination);

export default router;
