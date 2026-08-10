import express from 'express';
import { getDashboardStats, getAllUsers, deleteUser } from '../controllers/adminController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Admin protected endpoints
router.get('/stats', verifyToken, requireAdmin, getDashboardStats);
router.get('/users', verifyToken, requireAdmin, getAllUsers);
router.delete('/users/:id', verifyToken, requireAdmin, deleteUser);

export default router;
