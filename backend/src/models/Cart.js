import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
        quantity: { type: Number, default: 1 }
      }
    ]
  },
  { timestamps: true }
);

export const Cart = mongoose.model('Cart', cartSchema);
