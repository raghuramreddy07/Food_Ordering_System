import { Router } from 'express';
import { getPayments } from '../controllers/paymentController.js';
import { allowRoles, protect } from '../middleware/authMiddleware.js';

export const paymentRoutes = Router();

paymentRoutes.get('/', protect, allowRoles('admin'), getPayments);
