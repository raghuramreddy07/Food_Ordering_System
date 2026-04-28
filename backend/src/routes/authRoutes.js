import { Router } from 'express';
import { login, profile, register } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

export const authRoutes = Router();

authRoutes.post('/register', register);
authRoutes.post('/login', login);
authRoutes.get('/profile', protect, profile);
