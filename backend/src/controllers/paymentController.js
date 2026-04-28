import { Payment } from '../models/Payment.js';

export async function getPayments(req, res) {
  const payments = await Payment.find().populate('order').sort({ createdAt: -1 });
  res.json(payments);
}
