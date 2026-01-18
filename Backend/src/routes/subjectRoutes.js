import express from 'express';
import Subject from '../models/Subject.js';

const router = express.Router();

// GET /api/subjects - fetch all subjects
router.get('/', async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch subjects' });
  }
});


// ADMIN: Create a new subject
router.post('/', async (req, res) => {
  try {
    const { name, description, icon, isEnabled, levelId } = req.body;
    if (!levelId) {
      return res.status(400).json({ error: 'levelId is required' });
    }
    const subject = new Subject({ name, description, icon, isEnabled, levelId });
    await subject.save();
    res.status(201).json(subject);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create subject' });
  }
});

// ADMIN: Update a subject
router.put('/:id', async (req, res) => {
  try {
    const { name, description, icon, isEnabled, levelId } = req.body;
    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      { name, description, icon, isEnabled, levelId },
      { new: true }
    );
    if (!subject) return res.status(404).json({ error: 'Subject not found' });
    res.json(subject);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update subject' });
  }
});

// ADMIN: Activate/Deactivate a subject
router.patch('/:id/activate', async (req, res) => {
  try {
    const { isEnabled } = req.body;
    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      { isEnabled },
      { new: true }
    );
    if (!subject) return res.status(404).json({ error: 'Subject not found' });
    res.json(subject);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update subject status' });
  }
});

// ADMIN: Delete a subject
router.delete('/:id', async (req, res) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);
    if (!subject) return res.status(404).json({ error: 'Subject not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete subject' });
  }
});

export default router;
