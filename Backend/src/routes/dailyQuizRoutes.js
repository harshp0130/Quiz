import express from 'express';
import DailyQuiz from '../models/DailyQuiz.js';
import Question from '../models/Question.js';

const router = express.Router();

// GET /api/dailyquiz - Get all daily quizzes
router.get('/', async (req, res) => {
  try {
    const quizzes = await DailyQuiz.find();
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch daily quizzes' });
  }
});

// POST /api/dailyquiz - Admin sets daily quiz questions
router.post('/', async (req, res) => {
  try {
    const { date, questionIds } = req.body;
    if (!date || !Array.isArray(questionIds) || questionIds.length === 0) {
      return res.status(400).json({ error: 'Date and questionIds are required' });
    }
    // Validate all question IDs exist
    const questions = await Question.find({ _id: { $in: questionIds } });
    if (questions.length !== questionIds.length) {
      return res.status(400).json({ error: 'Some question IDs are invalid' });
    }
    // Upsert daily quiz for the date
    const dailyQuiz = await DailyQuiz.findOneAndUpdate(
      { date: new Date(date) },
      { questions: questionIds },
      { upsert: true, new: true }
    );
    res.json({ success: true, dailyQuiz });
  } catch (err) {
    res.status(500).json({ error: 'Failed to set daily quiz' });
  }
});

// GET /api/dailyquiz/:date - Get daily quiz for a date
router.get('/:date', async (req, res) => {
  try {
    const { date } = req.params;
    const dailyQuiz = await DailyQuiz.findOne({ date: new Date(date) }).populate('questions');
    if (!dailyQuiz) return res.status(404).json({ error: 'No quiz found for this date' });
    res.json(dailyQuiz);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch daily quiz' });
  }
});

export default router;
