import dotenv from 'dotenv';
dotenv.config();
import app from './app.js';
import connectDB from './config/db.js';

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`\n🚀 AdPluss Media API → http://localhost:${PORT}`);
    console.log(`🛡️  Admin Panel    → http://localhost:5173/admin/login`);
    console.log(`💊  Health Check   → http://localhost:${PORT}/api/health\n`);
  });
};

start();
