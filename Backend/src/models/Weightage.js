import mongoose from 'mongoose';

const weightageSchema = new mongoose.Schema({
  value: { type: Number, required: true, unique: true },
  description: { type: String },
  min: { type: Number, required: true },
  max: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Weightage', weightageSchema);
