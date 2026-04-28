import { Cart } from '../models/Cart.js';

export async function getCart(req, res) {
  const cart = await Cart.findOne({ customer: req.user._id }).populate('items.menuItem');
  res.json(cart || { customer: req.user._id, items: [] });
}

export async function saveCart(req, res) {
  const cart = await Cart.findOneAndUpdate(
    { customer: req.user._id },
    { items: req.body.items || [] },
    { new: true, upsert: true }
  ).populate('items.menuItem');
  res.json(cart);
}

export async function clearCart(req, res) {
  await Cart.findOneAndUpdate({ customer: req.user._id }, { items: [] }, { upsert: true });
  res.json({ message: 'Cart cleared' });
}
