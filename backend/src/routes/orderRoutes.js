import { Router } from 'express';
import { assignDelivery, createOrder, myOrders, updateOrderStatus } from '../controllers/orderController.js';
import { allowRoles, protect } from '../middleware/authMiddleware.js';

export const orderRoutes = Router();

orderRoutes.post('/', protect, allowRoles('customer', 'admin'), createOrder);
orderRoutes.get('/my-orders', protect, myOrders);
orderRoutes.patch('/:id/status', protect, allowRoles('restaurant', 'delivery', 'admin'), updateOrderStatus);
orderRoutes.patch('/:id/assign', protect, allowRoles('admin'), assignDelivery);
