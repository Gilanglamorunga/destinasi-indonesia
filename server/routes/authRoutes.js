import express from 'express';
import { login, register, getMe } from '../controllers/authController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Public auth endpoints
router.post('/login', login);
router.post('/register', register);

// Protected endpoint
router.get('/me', verifyToken, getMe);

export default router;
