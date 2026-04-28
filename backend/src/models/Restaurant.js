import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    location: { type: String, required: true },
    cuisine: { type: String, required: true },
    contactNumber: String,
    rating: { type: Number, default: 4 },
    eta: { type: String, default: '25-30 min' },
    image: String,
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Restaurant = mongoose.model('Restaurant', restaurantSchema);
