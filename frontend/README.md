# Online Food Ordering System

A full-stack MERN application with separate `frontend` and `backend` folders. Customers can browse restaurants, add food to cart, place orders, track status, and submit reviews. Restaurant owners, delivery staff, and admins each have focused dashboards.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Authentication: JWT, bcrypt
- Roles: customer, restaurant, delivery, admin

## Project Structure

```text
frontend/   React frontend
backend/    Express and MongoDB backend
```

## Frontend Pages

- `/login`
- `/restaurants`
- `/cart`
- `/orders`
- `/dashboard`

## Setup

1. Install dependencies:

```bash
npm.cmd install --prefix frontend
npm.cmd install --prefix backend
```

2. Create `backend/.env`:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/food_ordering_system
JWT_SECRET=change_this_secret
CLIENT_URL=http://localhost:5173
```

3. Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5001/api
```

4. Seed demo data:

```bash
npm.cmd run seed --prefix backend
```

5. Start the apps in two terminals:

```bash
npm.cmd run dev --prefix backend
npm.cmd run dev --prefix frontend
```

Frontend: `http://localhost:5173`
Backend: `http://localhost:5001`

## Demo Logins

After seeding:

- Customer: `ananya@example.com` / `Password@123`
- Restaurant owner: `owner@spicybites.com` / `Password@123`
- Delivery staff: `delivery@example.com` / `Password@123`
- Admin: `admin@example.com` / `Password@123`
