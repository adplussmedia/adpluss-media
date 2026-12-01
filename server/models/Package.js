import mongoose from 'mongoose';

const packageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number },
  priceDisplay: { type: String },
  billingType: { type: String, enum: ['monthly', 'yearly', 'one-time', 'custom'], default: 'monthly' },
  description: { type: String },
  features: [{ type: String }],
  ctaLabel: { type: String, default: 'Get Started' },
  isPopular: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Package', packageSchema);
