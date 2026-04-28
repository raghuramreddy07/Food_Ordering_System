import { Router } from 'express';
import { createMenuItem, deleteMenuItem, updateMenuItem } from '../controllers/menuController.js';
import { allowRoles, protect } from '../middleware/authMiddleware.js';

export const menuRoutes = Router();

menuRoutes.post('/', protect, allowRoles('restaurant', 'admin'), createMenuItem);
menuRoutes.put('/:id', protect, allowRoles('restaurant', 'admin'), updateMenuItem);
menuRoutes.delete('/:id', protect, allowRoles('restaurant', 'admin'), deleteMenuItem);
