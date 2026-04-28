import { Router } from 'express';
import { createReview, restaurantReviews } from '../controllers/reviewController.js';
import { protect } from '../middleware/authMiddleware.js';

export const reviewRoutes = Router();

reviewRoutes.post('/', protect, createReview);
reviewRoutes.get('/restaurant/:restaurantId', restaurantReviews);
