# Online Food Ordering System

A full-stack MERN application for online food ordering. The project is organized into two main folders:

```text
frontend/   React + Tailwind CSS user interface
backend/    Node.js + Express.js + MongoDB API
```

## Features

- User registration and login
- Role-based access for customer, restaurant owner, delivery staff, and admin
- Restaurant listing and search
- Menu browsing with category filters
- Add to cart and quantity updates
- Checkout with delivery address and payment method
- Order tracking
- Dashboard pages for all major roles
- MongoDB seed data with demo restaurants and menu items

## Technologies Used

- Frontend: React, Vite, Tailwind CSS, React Router, Lucide React
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Authentication: JWT, bcrypt
- Tools: npm, Postman, MongoDB Compass

## Folder Structure

```text
Online Food Ordering System/
├── frontend/
│   ├── src/
│   ├── package.json
│   └── README.md
│
├── backend/
│   ├── src/
│   ├── .env
│   └── package.json
│
└── README.md
```

## Environment Setup

Create `backend/.env`:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/food_ordering_system
JWT_SECRET=development_secret_change_me
CLIENT_URL=http://localhost:5173
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5001/api
```

## Install Dependencies

```bash
npm.cmd install --prefix frontend
npm.cmd install --prefix backend
```

## Seed Demo Data

Make sure MongoDB is running, then run:

```bash
npm.cmd run seed --prefix backend
```

## Run Project

Start backend:

```bash
npm.cmd run dev --prefix backend
```

Start frontend:

```bash
npm.cmd run dev --prefix frontend
```

Frontend URL:

```text
http://localhost:5173
```

Backend URL:

```text
http://localhost:5001
```

## Frontend Pages

- `/login`
- `/restaurants`
- `/cart`
- `/orders`
- `/dashboard`

## Demo Logins

After running the seed command:

```text
Customer:         ananya@example.com / Password@123
Restaurant owner: owner@spicybites.com / Password@123
Delivery staff:   delivery@example.com / Password@123
Admin:            admin@example.com / Password@123
```

## Project Flow

Customer logs in, browses restaurants, selects menu items, adds them to cart, places an order, makes payment, tracks order status, and gives feedback.

Restaurant owner manages menu items, availability, prices, and order status.

Delivery staff views assigned orders and updates delivery progress.

Admin manages users, restaurants, payments, reports, and system activity.
