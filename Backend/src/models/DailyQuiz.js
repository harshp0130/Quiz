import mongoose from 'mongoose';

const dailyQuizSchema = new mongoose.Schema({
  date: { type: Date, required: true, unique: true },
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('DailyQuiz', dailyQuizSchema);
