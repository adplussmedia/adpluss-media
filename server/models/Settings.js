import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  agencyName: { type: String, default: 'AdPluss Media' },
  tagline: { type: String, default: 'Creative Digital Agency — Strategy, Creativity, Growth' },
  email: { type: String, default: 'adplussmedia@gmail.com' },
  phone: { type: String, default: '+91 9081430119' },
  whatsapp: { type: String, default: '+91 9081430119' },
  address: { type: String, default: 'Ahmedabad, India' },
  instagram: { type: String, default: 'https://www.instagram.com/adplussmedia?hvrq=MTF1d2IwNjk2OHF1Nw%3D%3D' },
  twitter: { type: String, default: '#' },
  linkedin: { type: String, default: '#' },
  facebook: { type: String, default: 'https://www.facebook.com/share/1N425Y4KuZ/' },
}, { timestamps: true });

export default mongoose.model('Settings', settingsSchema);
