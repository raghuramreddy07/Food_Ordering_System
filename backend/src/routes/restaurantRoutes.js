import { Router } from 'express';
import { createRestaurant, getRestaurant, getRestaurants, updateRestaurant } from '../controllers/restaurantController.js';
import { allowRoles, protect } from '../middleware/authMiddleware.js';

export const restaurantRoutes = Router();

restaurantRoutes.get('/', getRestaurants);
restaurantRoutes.get('/:id', getRestaurant);
restaurantRoutes.post('/', protect, allowRoles('restaurant', 'admin'), createRestaurant);
restaurantRoutes.put('/:id', protect, allowRoles('restaurant', 'admin'), updateRestaurant);
