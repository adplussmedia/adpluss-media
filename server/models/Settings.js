import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  agencyName: { type: String, default: 'AdPluss Media' },
  tagline: { type: String, default: 'Creative Digital Agency — Strategy, Creativity, Growth' },
  email: { type: String, default: 'mohitsalvi227@gmail.com' },
  phone: { type: String, default: '+91 99747 37469' },
  whatsapp: { type: String, default: '+91 99747 37469' },
  address: { type: String, default: 'Ahmedabad, India' },
  instagram: { type: String, default: '#' },
  twitter: { type: String, default: '#' },
  linkedin: { type: String, default: '#' },
  facebook: { type: String, default: '#' },
}, { timestamps: true });

export default mongoose.model('Settings', settingsSchema);
