import mongoose from 'mongoose';

const clientSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true },
  phone: { type: String },
  company: { type: String },
  services: [{ type: String }],
  projectStatus: {
    type: String,
    enum: ['active', 'completed', 'paused', 'cancelled'],
    default: 'active'
  },
  revenue: { type: Number, default: 0 },
  notes: { type: String },
  leadRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' },
}, { timestamps: true });

export default mongoose.model('Client', clientSchema);
