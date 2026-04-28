import { Router } from 'express';
import { overview, users } from '../controllers/adminController.js';
import { allowRoles, protect } from '../middleware/authMiddleware.js';

export const adminRoutes = Router();

adminRoutes.get('/overview', protect, allowRoles('admin'), overview);
adminRoutes.get('/users', protect, allowRoles('admin'), users);
