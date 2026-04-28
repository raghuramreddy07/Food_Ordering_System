import { Router } from 'express';
import { clearCart, getCart, saveCart } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';

export const cartRoutes = Router();

cartRoutes.get('/', protect, getCart);
cartRoutes.put('/', protect, saveCart);
cartRoutes.delete('/', protect, clearCart);
