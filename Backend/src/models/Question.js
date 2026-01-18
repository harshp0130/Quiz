import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  level: { type: mongoose.Schema.Types.ObjectId, ref: 'Level', required: true },
  questionText: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswers: [{ type: String, required: true }], // Array of correct answer indices (e.g., ["A", "C"])
  weightageLevel: { type: Number, required: true },
  currentWeightage: { type: Number, required: true },
  timeLimit: { type: Number, required: true }, // in seconds
  explanation: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Question', questionSchema);
