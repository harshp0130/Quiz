import mongoose from 'mongoose';

const levelSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String },
  order: { type: Number, required: true },
  icon: { type: String },
  passingScore: { type: Number },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Level', levelSchema);
