import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  category: String,
  client: String,
  badge: { type: String, default: 'CONCEPT' },
  description: String,
  challenge: String,
  solution: String,
  results: String,
  thumbnail: String,
  images: [String],
  technologies: [String],
  isPublished: { type: Boolean, default: false },
  publishedAt: Date,
}, { timestamps: true });

export default mongoose.model('Portfolio', portfolioSchema);
