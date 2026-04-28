import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    paymentMethod: { type: String, enum: ['Online', 'Cash on Delivery'], default: 'Online' },
    paymentStatus: { type: String, enum: ['Pending', 'Success', 'Failed'], default: 'Success' },
    transactionId: String,
    amount: Number
  },
  { timestamps: true }
);

export const Payment = mongoose.model('Payment', paymentSchema);
