import express from 'express';
import Question from '../models/Question.js';
import User from '../models/User.js';

const router = express.Router();

// GET /api/questions?age=12&subject=subjectId&level=levelId
router.get('/', async (req, res) => {
  try {
    const { age, subject, level } = req.query;
    const filter = {};
    if (subject) filter.subject = subject;
    if (level) filter.level = level;
    // Optionally filter by age if needed (e.g., age-appropriate questions)
    // if (age) filter.age = { $lte: Number(age) };
    const questions = await Question.find(filter)
      .populate('subject')
      .populate('level');
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

// POST /api/questions - Create a new question
router.post('/', async (req, res) => {
  try {
    const { subjectId, level, question, optionA, optionB, optionC, optionD, correctAnswers, weightageLevel, currentWeightage, timeLimit, explanation } = req.body;
    const options = [optionA, optionB, optionC, optionD];
    const questionData = {
      subject: subjectId,
      level,
      questionText: question,
      options,
      correctAnswers: Array.isArray(correctAnswers) ? correctAnswers : [correctAnswers], // Ensure it's an array
      weightageLevel,
      currentWeightage,
      timeLimit,
      explanation
    };
    const newQuestion = new Question(questionData);
    await newQuestion.save();
    res.status(201).json(newQuestion);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create question' });
  }
});

// PUT /api/questions/:id - Update a question
router.put('/:id', async (req, res) => {
  try {
    const { subjectId, level, question, optionA, optionB, optionC, optionD, correctAnswers, weightageLevel, currentWeightage, timeLimit, explanation } = req.body;
    const options = [optionA, optionB, optionC, optionD];
    const updateData = {
      subject: subjectId,
      level,
      questionText: question,
      options,
      correctAnswers: Array.isArray(correctAnswers) ? correctAnswers : [correctAnswers], // Ensure it's an array
      weightageLevel,
      currentWeightage,
      timeLimit,
      explanation
    };
    const updatedQuestion = await Question.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updatedQuestion) {
      return res.status(404).json({ error: 'Question not found' });
    }
    res.json(updatedQuestion);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update question' });
  }
});

// DELETE /api/questions/:id - Delete a question
router.delete('/:id', async (req, res) => {
  try {
    const deletedQuestion = await Question.findByIdAndDelete(req.params.id);
    if (!deletedQuestion) {
      return res.status(404).json({ error: 'Question not found' });
    }
    res.json({ message: 'Question deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete question' });
  }
});

export default router;
