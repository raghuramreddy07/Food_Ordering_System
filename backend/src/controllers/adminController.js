import { Order } from '../models/Order.js';
import { Restaurant } from '../models/Restaurant.js';
import { User } from '../models/User.js';
import { Payment } from '../models/Payment.js';

export async function overview(req, res) {
  const [users, restaurants, orders, payments] = await Promise.all([
    User.countDocuments(),
    Restaurant.countDocuments(),
    Order.countDocuments(),
    Payment.find()
  ]);
  const revenue = payments.reduce((sum, payment) => sum + (payment.paymentStatus === 'Success' ? payment.amount || 0 : 0), 0);
  res.json({ users, restaurants, orders, revenue });
}

export async function users(req, res) {
  res.json(await User.find().select('-password').sort({ createdAt: -1 }));
}
