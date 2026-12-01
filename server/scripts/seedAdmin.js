import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '../.env') });

import mongoose from 'mongoose';
import User from '../models/User.js';

const seed = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/adpluss';
    await mongoose.connect(uri);
    const existing = await User.findOne({ email: 'admin@adplussmedia.com' });
    if (existing) { console.log('✅ Admin already exists:', existing.email); process.exit(0); }
    await User.create({ name: 'AdPluss Admin', email: 'admin@adplussmedia.com', password: 'Admin@2026', role: 'super_admin' });
    console.log('✅ Admin created!');
    console.log('📧 Email:    admin@adplussmedia.com');
    console.log('🔑 Password: Admin@2026');
    process.exit(0);
  } catch (err) { console.error('❌ Seed error:', err.message); process.exit(1); }
};
seed();
