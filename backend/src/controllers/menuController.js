import { MenuItem } from '../models/MenuItem.js';

export async function createMenuItem(req, res) {
  const item = await MenuItem.create(req.body);
  res.status(201).json(item);
}

export async function updateMenuItem(req, res) {
  const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: 'Menu item not found' });
  res.json(item);
}

export async function deleteMenuItem(req, res) {
  const item = await MenuItem.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Menu item not found' });
  res.json({ message: 'Menu item deleted' });
}
