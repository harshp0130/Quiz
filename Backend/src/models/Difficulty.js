import mongoose from 'mongoose';

const difficultySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Difficulty', difficultySchema);
