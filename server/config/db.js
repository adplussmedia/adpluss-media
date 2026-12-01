import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      const foundKeys = Object.keys(process.env).filter((k) => /MONGO|DB|JWT|CLIENT|PORT/i.test(k));
      console.error('Matching env keys present:', foundKeys);
      throw new Error('MONGODB_URI is not set. Add it in Render Dashboard -> Environment -> Environment Variables.');
    }
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

export default connectDB;
