import { Review } from '../models/Review.js';

export async function createReview(req, res) {
  const review = await Review.create({ ...req.body, customer: req.user._id });
  res.status(201).json(review);
}

export async function restaurantReviews(req, res) {
  const reviews = await Review.find({ restaurant: req.params.restaurantId }).populate('customer', 'name').sort({ createdAt: -1 });
  res.json(reviews);
}
