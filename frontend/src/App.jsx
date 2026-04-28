import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import {
  Bell,
  Bike,
  ChefHat,
  Clock3,
  CreditCard,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu as MenuIcon,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  UserRound,
  UtensilsCrossed,
  X
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const demoRestaurants = [
  {
    _id: 'r1',
    name: 'Spicy Bites',
    location: 'Hyderabad',
    cuisine: 'Fast Food',
    rating: 4.7,
    eta: '25-30 min',
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80',
    menu: [
      { _id: 'm1', itemName: 'Veg Burger', price: 120, category: 'Fast Food', availability: true },
      { _id: 'm2', itemName: 'French Fries', price: 100, category: 'Sides', availability: true },
      { _id: 'm3', itemName: 'Fresh Lime Juice', price: 70, category: 'Drinks', availability: true }
    ]
  },
  {
    _id: 'r2',
    name: 'Tandoori Trails',
    location: 'Bengaluru',
    cuisine: 'North Indian',
    rating: 4.5,
    eta: '30-35 min',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
    menu: [
      { _id: 'm4', itemName: 'Paneer Tikka', price: 210, category: 'Starters', availability: true },
      { _id: 'm5', itemName: 'Butter Naan', price: 50, category: 'Breads', availability: true },
      { _id: 'm6', itemName: 'Dal Makhani', price: 180, category: 'Main Course', availability: true }
    ]
  },
  {
    _id: 'r3',
    name: 'Green Bowl',
    location: 'Pune',
    cuisine: 'Healthy',
    rating: 4.8,
    eta: '20-25 min',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80',
    menu: [
      { _id: 'm7', itemName: 'Quinoa Bowl', price: 240, category: 'Healthy', availability: true },
      { _id: 'm8', itemName: 'Avocado Toast', price: 190, category: 'Breakfast', availability: true },
      { _id: 'm9', itemName: 'Berry Smoothie', price: 150, category: 'Drinks', availability: true }
    ]
  },
  {
    _id: 'r4',
    name: 'Pizza Harbor',
    location: 'Mumbai',
    cuisine: 'Italian',
    rating: 4.6,
    eta: '28-34 min',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
    menu: [
      { _id: 'm10', itemName: 'Margherita Pizza', price: 260, category: 'Pizza', availability: true },
      { _id: 'm11', itemName: 'Farmhouse Pizza', price: 340, category: 'Pizza', availability: true },
      { _id: 'm12', itemName: 'Garlic Bread', price: 130, category: 'Sides', availability: true }
    ]
  },
  {
    _id: 'r5',
    name: 'Biryani House',
    location: 'Hyderabad',
    cuisine: 'Biryani',
    rating: 4.9,
    eta: '35-40 min',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=900&q=80',
    menu: [
      { _id: 'm13', itemName: 'Veg Dum Biryani', price: 230, category: 'Biryani', availability: true },
      { _id: 'm14', itemName: 'Paneer Biryani', price: 270, category: 'Biryani', availability: true },
      { _id: 'm15', itemName: 'Mirchi Salan', price: 90, category: 'Sides', availability: true }
    ]
  },
  {
    _id: 'r6',
    name: 'Sushi Street',
    location: 'Delhi',
    cuisine: 'Japanese',
    rating: 4.4,
    eta: '32-38 min',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80',
    menu: [
      { _id: 'm16', itemName: 'Veg Sushi Roll', price: 310, category: 'Japanese', availability: true },
      { _id: 'm17', itemName: 'Miso Soup', price: 160, category: 'Soups', availability: true },
      { _id: 'm18', itemName: 'Tempura Veg', price: 250, category: 'Starters', availability: true }
    ]
  },
  {
    _id: 'r7',
    name: 'Cafe Morning',
    location: 'Chennai',
    cuisine: 'Cafe',
    rating: 4.3,
    eta: '18-24 min',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    menu: [
      { _id: 'm19', itemName: 'Masala Sandwich', price: 150, category: 'Cafe', availability: true },
      { _id: 'm20', itemName: 'Cold Coffee', price: 140, category: 'Drinks', availability: true },
      { _id: 'm21', itemName: 'Chocolate Muffin', price: 110, category: 'Desserts', availability: true }
    ]
  }
];

const AppContext = createContext(null);

function useApp() {
  return useContext(AppContext);
}

async function api(path, options = {}) {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    ...options
  });
  if (!response.ok) throw new Error((await response.json()).message || 'Request failed');
  return response.json();
}

function AppProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
  const [restaurants, setRestaurants] = useState(demoRestaurants);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [toast, setToast] = useState('');

  useEffect(() => {
    api('/restaurants').then((data) => data.length && setRestaurants(data)).catch(() => {});
    if (user) api('/orders/my-orders').then(setOrders).catch(() => {});
  }, [user]);

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2400);
  };

  const login = async (email, password) => {
    const data = await api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
    notify(`Welcome back, ${data.user.name}`);
  };

  const register = async (payload) => {
    const data = await api('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
    notify('Account created');
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    notify('Logged out');
  };

  const addToCart = (restaurant, item) => {
    setCart((items) => {
      const found = items.find((entry) => entry._id === item._id);
      if (found) return items.map((entry) => (entry._id === item._id ? { ...entry, quantity: entry.quantity + 1 } : entry));
      return [...items, { ...item, quantity: 1, restaurantId: restaurant._id, restaurantName: restaurant.name }];
    });
    notify(`${item.itemName} added to cart`);
  };

  const updateCart = (id, delta) => {
    setCart((items) => items.map((item) => (item._id === id ? { ...item, quantity: item.quantity + delta } : item)).filter((item) => item.quantity > 0));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const placeOrder = async (address, paymentMethod) => {
    if (!user) throw new Error('Please login before checkout');
    const payload = {
      restaurantId: cart[0]?.restaurantId,
      items: cart.map(({ _id, itemName, price, quantity }) => ({ menuItem: _id, name: itemName, price, quantity })),
      deliveryAddress: address,
      paymentMethod
    };

    try {
      const order = await api('/orders', { method: 'POST', body: JSON.stringify(payload) });
      setOrders((prev) => [order, ...prev]);
    } catch {
      setOrders((prev) => [
        {
          _id: `local-${Date.now()}`,
          restaurantName: cart[0]?.restaurantName || 'Restaurant',
          totalAmount: total,
          deliveryAddress: address,
          status: 'Preparing',
          createdAt: new Date().toISOString()
        },
        ...prev
      ]);
    }

    setCart([]);
    notify('Order placed successfully');
  };

  const value = useMemo(
    () => ({ user, restaurants, cart, orders, total, toast, login, register, logout, addToCart, updateCart, placeOrder }),
    [user, restaurants, cart, orders, total, toast]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

function Shell() {
  const { user, cart, logout, toast } = useApp();
  const [open, setOpen] = useState(false);
  const links = [
    ['Restaurants', '/restaurants'],
    ['Cart', '/cart'],
    ['Orders', '/orders'],
    ['Dashboard', '/dashboard']
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/restaurants" className="flex items-center gap-3 text-xl font-semibold">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-red-500 text-white shadow-sm">
              <ChefHat size={21} />
            </span>
            CraveCart
          </Link>

          <button className="grid h-10 w-10 place-items-center rounded-lg bg-stone-100 md:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <MenuIcon size={20} />
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            {links.map(([label, to]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-stone-100 hover:text-slate-900'}`}>
                {label}
              </NavLink>
            ))}
            <Link to="/cart" className="ml-2 inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
              <ShoppingBag size={17} /> {cart.length}
            </Link>
            {user ? (
              <button onClick={logout} className="inline-flex items-center gap-2 rounded-lg bg-stone-100 px-3 py-2 text-sm font-medium">
                <LogOut size={17} /> Logout
              </button>
            ) : (
              <Link to="/login" className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white shadow-sm">
                Login
              </Link>
            )}
          </nav>
        </div>

        {open && (
          <div className="fixed inset-0 z-50 bg-slate-950/30 md:hidden">
            <div className="ml-auto h-full w-72 bg-white p-5 shadow-xl">
              <button className="mb-6 grid h-10 w-10 place-items-center rounded-lg bg-stone-100" onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={20} />
              </button>
              <div className="grid gap-2">
                {links.map(([label, to]) => (
                  <NavLink key={to} to={to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-medium text-slate-700 hover:bg-stone-100">
                    {label}
                  </NavLink>
                ))}
                <Link to="/login" onClick={() => setOpen(false)} className="rounded-lg bg-red-500 px-3 py-3 text-center font-medium text-white">
                  Login
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/restaurants" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/restaurants" element={<RestaurantsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="*" element={<Navigate to="/restaurants" replace />} />
        </Routes>
      </main>

      {toast ? <div className="fixed bottom-5 right-5 z-50 rounded-lg bg-slate-950 px-4 py-3 text-sm font-medium text-white shadow-lg">{toast}</div> : null}
    </div>
  );
}

function PageHero({ icon: Icon, label, title, text, image }) {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      {image ? <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" /> : null}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/25" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-amber-200 ring-1 ring-white/20">
          <Icon size={16} /> {label}
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base font-normal leading-7 text-stone-200 sm:text-lg">{text}</p>
      </div>
    </section>
  );
}

function RestaurantsPage() {
  const { restaurants, addToCart } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(restaurants.flatMap((restaurant) => restaurant.menu?.map((item) => item.category) || []))];
  const filtered = restaurants.filter((restaurant) =>
    [restaurant.name, restaurant.location, restaurant.cuisine].join(' ').toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <PageHero
        icon={UtensilsCrossed}
        label="Restaurants"
        title="Browse menus, compare dishes, and order in a few clicks."
        text="Search restaurants by city or cuisine, filter by food category, and build your cart from a cleaner restaurant-first page."
        image="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-red-500">Popular kitchens</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-950">Restaurants near you</h2>
          </div>
          <label className="flex min-h-12 w-full items-center gap-3 rounded-lg border border-stone-200 bg-white px-4 shadow-sm lg:max-w-md">
            <Search size={18} className="text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search restaurant, city, cuisine" className="w-full bg-transparent text-sm outline-none" />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((entry) => (
            <button key={entry} onClick={() => setCategory(entry)} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${entry === category ? 'bg-slate-950 text-white' : 'bg-white text-slate-600 ring-1 ring-stone-200 hover:bg-stone-100'}`}>
              {entry}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {filtered.map((restaurant) => (
            <article key={restaurant._id} className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <img src={restaurant.image} alt={restaurant.name} className="h-52 w-full object-cover" />
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold">{restaurant.name}</h3>
                    <p className="mt-1 text-sm font-normal text-slate-500">{restaurant.cuisine} • {restaurant.location}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-sm font-medium text-amber-700">
                    <Star size={15} fill="currentColor" /> {restaurant.rating}
                  </span>
                </div>
                <p className="mt-4 inline-flex items-center gap-2 text-sm font-normal text-slate-500">
                  <Clock3 size={16} /> {restaurant.eta}
                </p>
                <div className="mt-5 grid gap-3">
                  {(restaurant.menu || []).filter((item) => category === 'All' || item.category === category).map((item) => (
                    <div key={item._id} className="flex items-center justify-between rounded-lg bg-stone-50 p-3">
                      <div>
                        <p className="font-medium">{item.itemName}</p>
                        <p className="mt-1 text-sm font-normal text-slate-500">{item.category} • ₹{item.price}</p>
                      </div>
                      <button onClick={() => addToCart(restaurant, item)} className="grid h-10 w-10 place-items-center rounded-lg bg-red-500 text-white shadow-sm" aria-label={`Add ${item.itemName}`}>
                        <Plus size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function CartPage() {
  const { cart, total, updateCart, placeOrder, user } = useApp();
  const [address, setAddress] = useState('Hyderabad, Telangana');
  const [paymentMethod, setPaymentMethod] = useState('Online');
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      await placeOrder(address, paymentMethod);
    } catch (error) {
      alert(error.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHero
        icon={ShoppingBag}
        label="Cart"
        title="Review your basket before checkout."
        text="Update quantities, confirm your delivery address, choose a payment mode, and place the order."
        image="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1800&q=80"
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
        <div>
          <h2 className="text-3xl font-semibold">Order items</h2>
          <div className="mt-6 grid gap-4">
            {cart.length === 0 ? (
              <div className="rounded-xl border border-dashed border-stone-300 bg-white p-8 text-slate-500">Your cart is empty. Add food from the restaurants page.</div>
            ) : (
              cart.map((item) => (
                <div key={item._id} className="flex items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
                  <div>
                    <p className="text-lg font-medium">{item.itemName}</p>
                    <p className="mt-1 text-sm font-normal text-slate-500">{item.restaurantName} • ₹{item.price}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="grid h-9 w-9 place-items-center rounded-lg bg-stone-100" onClick={() => updateCart(item._id, -1)} aria-label="Decrease quantity">
                      <Minus size={16} />
                    </button>
                    <span className="w-6 text-center font-medium">{item.quantity}</span>
                    <button className="grid h-9 w-9 place-items-center rounded-lg bg-stone-100" onClick={() => updateCart(item._id, 1)} aria-label="Increase quantity">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <form onSubmit={submit} className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="text-2xl font-semibold">Checkout</h3>
          <label className="mt-5 block text-sm font-medium text-slate-700">
            Delivery address
            <input value={address} onChange={(event) => setAddress(event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-stone-200 px-3 outline-none focus:border-red-400" required />
          </label>
          <label className="mt-4 block text-sm font-medium text-slate-700">
            Payment method
            <select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-stone-200 px-3 outline-none focus:border-red-400">
              <option>Online</option>
              <option>Cash on Delivery</option>
            </select>
          </label>
          <div className="mt-6 flex items-center justify-between border-t border-stone-200 pt-5">
            <span className="font-normal text-slate-500">Total</span>
            <strong className="text-3xl font-semibold">₹{total}</strong>
          </div>
          <button disabled={!cart.length || busy || !user} className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-red-500 text-sm font-medium text-white shadow-sm disabled:bg-slate-300">
            <CreditCard size={18} /> {user ? (busy ? 'Placing order...' : 'Place order') : 'Login to checkout'}
          </button>
        </form>
      </section>
    </>
  );
}

function LoginPage() {
  const { user, login, register } = useApp();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: 'Ananya', email: 'ananya@example.com', password: 'Password@123', role: 'customer' });

  useEffect(() => {
    if (user) navigate('/restaurants', { replace: true });
  }, [user, navigate]);

  const submit = async (event) => {
    event.preventDefault();
    try {
      mode === 'login' ? await login(form.email, form.password) : await register(form);
      navigate('/restaurants', { replace: true });
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <section className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-slate-950 lg:block">
        <img src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1400&q=80" alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-slate-950/20" />
        <div className="relative flex h-full flex-col justify-end p-12 text-white">
          <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-amber-200">
            <ShieldCheck size={16} /> Secure role access
          </p>
          <h1 className="max-w-xl text-5xl font-semibold leading-tight">One login for customers, restaurants, delivery, and admins.</h1>
          <p className="mt-5 max-w-lg text-lg font-normal leading-8 text-stone-200">JWT authentication keeps each role focused on the tools they need.</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <form onSubmit={submit} className="w-full max-w-md rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="grid grid-cols-2 rounded-lg bg-stone-100 p-1">
            <button type="button" onClick={() => setMode('login')} className={`rounded-md py-2 text-sm font-medium ${mode === 'login' ? 'bg-white shadow-sm' : 'text-slate-500'}`}>Login</button>
            <button type="button" onClick={() => setMode('register')} className={`rounded-md py-2 text-sm font-medium ${mode === 'register' ? 'bg-white shadow-sm' : 'text-slate-500'}`}>Register</button>
          </div>
          <h2 className="mt-6 text-3xl font-semibold">{mode === 'login' ? 'Welcome back' : 'Create account'}</h2>
          {mode === 'register' && (
            <label className="mt-5 block text-sm font-medium text-slate-700">
              Name
              <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="mt-2 h-11 w-full rounded-lg border border-stone-200 px-3 outline-none focus:border-red-400" />
            </label>
          )}
          <label className="mt-5 block text-sm font-medium text-slate-700">
            Email
            <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="mt-2 h-11 w-full rounded-lg border border-stone-200 px-3 outline-none focus:border-red-400" />
          </label>
          <label className="mt-4 block text-sm font-medium text-slate-700">
            Password
            <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="mt-2 h-11 w-full rounded-lg border border-stone-200 px-3 outline-none focus:border-red-400" />
          </label>
          {mode === 'register' && (
            <label className="mt-4 block text-sm font-medium text-slate-700">
              Role
              <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} className="mt-2 h-11 w-full rounded-lg border border-stone-200 px-3 outline-none focus:border-red-400">
                <option value="customer">Customer</option>
                <option value="restaurant">Restaurant Owner</option>
                <option value="delivery">Delivery Staff</option>
              </select>
            </label>
          )}
          <button className="mt-6 h-12 w-full rounded-lg bg-red-500 text-sm font-medium text-white shadow-sm">{mode === 'login' ? 'Login' : 'Create account'}</button>
          {user && <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm font-normal text-emerald-700">Signed in as {user.name} ({user.role})</p>}
        </form>
      </div>
    </section>
  );
}

function OrdersPage() {
  const { orders } = useApp();
  const fallback = [{ _id: 'sample', status: 'Out for Delivery', totalAmount: 290, restaurantName: 'Spicy Bites', deliveryAddress: 'Hyderabad', createdAt: new Date().toISOString() }];
  const visibleOrders = orders.length ? orders : fallback;

  return (
    <>
      <PageHero
        icon={PackageCheck}
        label="Orders"
        title="Track preparation, pickup, and delivery status."
        text="Customers can follow their food from kitchen to doorstep while restaurants and delivery staff update each step."
        image="https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1800&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {visibleOrders.map((order) => (
            <article key={order._id} className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-normal text-slate-500">Order #{String(order._id).slice(-6)}</p>
                  <h3 className="mt-1 text-xl font-semibold">{order.restaurantName || order.restaurant?.name || 'Restaurant order'}</h3>
                  <p className="mt-2 text-sm font-normal text-slate-500">{order.deliveryAddress}</p>
                </div>
                <strong className="text-2xl font-semibold text-red-500">₹{order.totalAmount}</strong>
              </div>
              <div className="mt-6 grid gap-3">
                {['Preparing', 'Out for Delivery', 'Delivered'].map((step) => (
                  <span key={step} className={`rounded-lg px-3 py-2 text-sm font-medium ${step === order.status ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100' : 'bg-stone-50 text-slate-500'}`}>
                    {step}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function DashboardPage() {
  const { user, restaurants, orders, total, cart } = useApp();
  const panels = [
    { icon: Store, title: 'Restaurant Dashboard', value: `${restaurants.length} kitchens`, text: 'Manage menu items, prices, availability, incoming orders, and sales summaries.' },
    { icon: Bike, title: 'Delivery Dashboard', value: 'Live routes', text: 'View assigned deliveries and update pickup, route, and delivered progress.' },
    { icon: ShieldCheck, title: 'Admin Dashboard', value: 'Platform control', text: 'Monitor users, restaurants, payments, reports, complaints, and system health.' },
    { icon: UserRound, title: 'Customer Dashboard', value: `${orders.length} orders`, text: 'Track order history, saved addresses, reviews, and favorite restaurants.' }
  ];

  return (
    <>
      <PageHero
        icon={LayoutDashboard}
        label="Dashboard"
        title="A clear operating view for every role."
        text="The dashboard page separates customer, restaurant, delivery, and admin responsibilities into simple action areas."
        image="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Signed in</p>
            <p className="mt-2 text-2xl font-semibold">{user ? user.name : 'Guest user'}</p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Cart value</p>
            <p className="mt-2 text-2xl font-semibold">₹{total}</p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Items waiting</p>
            <p className="mt-2 text-2xl font-semibold">{cart.length}</p>
          </div>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-4">
          {panels.map(({ icon: Icon, title, value, text }) => (
            <article key={title} className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-red-50 text-red-500">
                <Icon size={23} />
              </div>
              <p className="mt-5 text-sm font-medium text-slate-500">{value}</p>
              <h3 className="mt-2 text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm font-normal leading-6 text-slate-500">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
