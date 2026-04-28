import { MenuItem } from '../models/MenuItem.js';
import { Restaurant } from '../models/Restaurant.js';

export async function getRestaurants(req, res) {
  const { search, category } = req.query;
  const filter = {};
  if (search) {
    filter.$or = [
      { name: new RegExp(search, 'i') },
      { location: new RegExp(search, 'i') },
      { cuisine: new RegExp(search, 'i') }
    ];
  }

  const restaurants = await Restaurant.find(filter).lean();
  const ids = restaurants.map((entry) => entry._id);
  const menuFilter = { restaurant: { $in: ids }, ...(category ? { category } : {}) };
  const menuItems = await MenuItem.find(menuFilter).lean();

  res.json(
    restaurants.map((restaurant) => ({
      ...restaurant,
      menu: menuItems.filter((item) => String(item.restaurant) === String(restaurant._id))
    }))
  );
}

export async function getRestaurant(req, res) {
  const restaurant = await Restaurant.findById(req.params.id).lean();
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
  const menu = await MenuItem.find({ restaurant: restaurant._id }).lean();
  res.json({ ...restaurant, menu });
}

export async function createRestaurant(req, res) {
  const restaurant = await Restaurant.create({ ...req.body, owner: req.user._id });
  res.status(201).json(restaurant);
}

export async function updateRestaurant(req, res) {
  const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
  res.json(restaurant);
}
