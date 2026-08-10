import express from 'express';
import {
  getAllTimeline,
  getTimelineById,
  createTimeline,
  updateTimeline,
  deleteTimeline
} from '../controllers/timelineController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getAllTimeline);
router.get('/:id', getTimelineById);

// Protected Admin routes
router.post('/', verifyToken, requireAdmin, upload.single('image'), createTimeline);
router.put('/:id', verifyToken, requireAdmin, upload.single('image'), updateTimeline);
router.delete('/:id', verifyToken, requireAdmin, deleteTimeline);

export default router;
