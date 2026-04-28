import { Order } from '../models/Order.js';
import { Payment } from '../models/Payment.js';
import { Restaurant } from '../models/Restaurant.js';

function calculateTotal(items) {
  return items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0);
}

export async function createOrder(req, res) {
  const { restaurantId, items, deliveryAddress, paymentMethod } = req.body;
  if (!items?.length) return res.status(400).json({ message: 'Order requires at least one item' });

  const order = await Order.create({
    customer: req.user._id,
    restaurant: restaurantId,
    items,
    deliveryAddress,
    paymentMethod,
    totalAmount: calculateTotal(items),
    paymentStatus: paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Success'
  });

  await Payment.create({
    order: order._id,
    paymentMethod,
    paymentStatus: order.paymentStatus,
    amount: order.totalAmount,
    transactionId: `TXN-${Date.now()}`
  });

  const restaurant = await Restaurant.findById(restaurantId);
  res.status(201).json({ ...order.toObject(), restaurantName: restaurant?.name });
}

export async function myOrders(req, res) {
  const filter =
    req.user.role === 'customer'
      ? { customer: req.user._id }
      : req.user.role === 'delivery'
        ? { deliveryStaff: req.user._id }
        : {};
  const orders = await Order.find(filter).populate('restaurant', 'name location').sort({ createdAt: -1 });
  res.json(orders.map((order) => ({ ...order.toObject(), restaurantName: order.restaurant?.name })));
}

export async function updateOrderStatus(req, res) {
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
}

export async function assignDelivery(req, res) {
  const order = await Order.findByIdAndUpdate(req.params.id, { deliveryStaff: req.body.deliveryStaff }, { new: true });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
}
