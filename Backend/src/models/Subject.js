import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String },
  icon: { type: String },
  isEnabled: { type: Boolean, default: true },
  levelId: { type: mongoose.Schema.Types.ObjectId, ref: 'Level', required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Subject', subjectSchema);
