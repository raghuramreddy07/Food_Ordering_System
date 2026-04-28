import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { MenuItem } from './models/MenuItem.js';
import { Order } from './models/Order.js';
import { Payment } from './models/Payment.js';
import { Restaurant } from './models/Restaurant.js';
import { Review } from './models/Review.js';
import { User } from './models/User.js';
import { Cart } from './models/Cart.js';

dotenv.config();

const password = 'Password@123';

async function seed() {
  await connectDB();
  await Promise.all([
    Cart.deleteMany(),
    Payment.deleteMany(),
    Review.deleteMany(),
    Order.deleteMany(),
    MenuItem.deleteMany(),
    Restaurant.deleteMany(),
    User.deleteMany()
  ]);

  const [customer, owner, delivery, admin] = await User.create([
    { name: 'Ananya Rao', email: 'ananya@example.com', password, role: 'customer', address: 'Hyderabad, Telangana' },
    { name: 'Spicy Bites Owner', email: 'owner@spicybites.com', password, role: 'restaurant' },
    { name: 'Rahul Delivery', email: 'delivery@example.com', password, role: 'delivery' },
    { name: 'Admin User', email: 'admin@example.com', password, role: 'admin' }
  ]);

  const restaurants = await Restaurant.create([
    {
      owner: owner._id,
      name: 'Spicy Bites',
      location: 'Hyderabad',
      cuisine: 'Fast Food',
      contactNumber: '9876543210',
      rating: 4.7,
      eta: '25-30 min',
      image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80'
    },
    {
      owner: owner._id,
      name: 'Tandoori Trails',
      location: 'Bengaluru',
      cuisine: 'North Indian',
      contactNumber: '9876543211',
      rating: 4.5,
      eta: '30-35 min',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80'
    },
    {
      owner: owner._id,
      name: 'Green Bowl',
      location: 'Pune',
      cuisine: 'Healthy',
      contactNumber: '9876543212',
      rating: 4.8,
      eta: '20-25 min',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80'
    },
    {
      owner: owner._id,
      name: 'Pizza Harbor',
      location: 'Mumbai',
      cuisine: 'Italian',
      contactNumber: '9876543213',
      rating: 4.6,
      eta: '28-34 min',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80'
    },
    {
      owner: owner._id,
      name: 'Biryani House',
      location: 'Hyderabad',
      cuisine: 'Biryani',
      contactNumber: '9876543214',
      rating: 4.9,
      eta: '35-40 min',
      image: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=900&q=80'
    },
    {
      owner: owner._id,
      name: 'Sushi Street',
      location: 'Delhi',
      cuisine: 'Japanese',
      contactNumber: '9876543215',
      rating: 4.4,
      eta: '32-38 min',
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80'
    },
    {
      owner: owner._id,
      name: 'Cafe Morning',
      location: 'Chennai',
      cuisine: 'Cafe',
      contactNumber: '9876543216',
      rating: 4.3,
      eta: '18-24 min',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80'
    }
  ]);

  const [spicy, tandoori, green, pizza, biryani, sushi, cafe] = restaurants;
  await MenuItem.create([
    { restaurant: spicy._id, itemName: 'Veg Burger', price: 120, category: 'Fast Food', availability: true },
    { restaurant: spicy._id, itemName: 'French Fries', price: 100, category: 'Sides', availability: true },
    { restaurant: spicy._id, itemName: 'Fresh Lime Juice', price: 70, category: 'Drinks', availability: true },
    { restaurant: tandoori._id, itemName: 'Paneer Tikka', price: 210, category: 'Starters', availability: true },
    { restaurant: tandoori._id, itemName: 'Butter Naan', price: 50, category: 'Breads', availability: true },
    { restaurant: tandoori._id, itemName: 'Dal Makhani', price: 180, category: 'Main Course', availability: true },
    { restaurant: green._id, itemName: 'Quinoa Bowl', price: 240, category: 'Healthy', availability: true },
    { restaurant: green._id, itemName: 'Avocado Toast', price: 190, category: 'Breakfast', availability: true },
    { restaurant: green._id, itemName: 'Berry Smoothie', price: 150, category: 'Drinks', availability: true },
    { restaurant: pizza._id, itemName: 'Margherita Pizza', price: 260, category: 'Pizza', availability: true },
    { restaurant: pizza._id, itemName: 'Farmhouse Pizza', price: 340, category: 'Pizza', availability: true },
    { restaurant: pizza._id, itemName: 'Garlic Bread', price: 130, category: 'Sides', availability: true },
    { restaurant: biryani._id, itemName: 'Veg Dum Biryani', price: 230, category: 'Biryani', availability: true },
    { restaurant: biryani._id, itemName: 'Paneer Biryani', price: 270, category: 'Biryani', availability: true },
    { restaurant: biryani._id, itemName: 'Mirchi Salan', price: 90, category: 'Sides', availability: true },
    { restaurant: sushi._id, itemName: 'Veg Sushi Roll', price: 310, category: 'Japanese', availability: true },
    { restaurant: sushi._id, itemName: 'Miso Soup', price: 160, category: 'Soups', availability: true },
    { restaurant: sushi._id, itemName: 'Tempura Veg', price: 250, category: 'Starters', availability: true },
    { restaurant: cafe._id, itemName: 'Masala Sandwich', price: 150, category: 'Cafe', availability: true },
    { restaurant: cafe._id, itemName: 'Cold Coffee', price: 140, category: 'Drinks', availability: true },
    { restaurant: cafe._id, itemName: 'Chocolate Muffin', price: 110, category: 'Desserts', availability: true }
  ]);

  const order = await Order.create({
    customer: customer._id,
    restaurant: spicy._id,
    deliveryStaff: delivery._id,
    items: [
      { name: 'Veg Burger', price: 120, quantity: 1 },
      { name: 'French Fries', price: 100, quantity: 1 },
      { name: 'Fresh Lime Juice', price: 70, quantity: 1 }
    ],
    totalAmount: 290,
    deliveryAddress: 'Hyderabad, Telangana',
    status: 'Out for Delivery',
    paymentStatus: 'Success',
    paymentMethod: 'Online'
  });

  await Payment.create({ order: order._id, paymentMethod: 'Online', paymentStatus: 'Success', amount: 290, transactionId: 'TXN-DEMO-001' });
  await Review.create({ customer: customer._id, restaurant: spicy._id, rating: 5, comment: 'Food was delicious and delivery was fast.' });

  console.log('Seed complete');
  await mongoose.connection.close();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.connection.close();
  process.exit(1);
});
