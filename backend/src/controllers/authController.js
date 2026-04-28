import { User } from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';

function authResponse(user) {
  return {
    token: generateToken(user),
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
}

export async function register(req, res) {
  const { name, email, password, role, phone, address } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Email already registered' });

  const user = await User.create({ name, email, password, role, phone, address });
  res.status(201).json(authResponse(user));
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  res.json(authResponse(user));
}

export async function profile(req, res) {
  res.json(req.user);
}
