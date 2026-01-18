import express from 'express';
import Level from '../models/Level.js';
import User from '../models/User.js';

const router = express.Router();

// GET /api/levels - Get all levels
router.get('/', async (req, res) => {
  try {
    const levels = await Level.find();
    res.json(levels);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch levels' });
  }
});

// ADMIN: Create a new level
router.post('/', async (req, res) => {
  try {
    const { name, description, order, createdBy, icon, passingScore } = req.body;
    const level = new Level({ name, description, order, createdBy, icon, passingScore });
    await level.save();
    res.status(201).json(level);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create level' });
  }
});

// ADMIN: Update a level
router.put('/:id', async (req, res) => {
  try {
    const { name, description, order, createdBy, icon, passingScore } = req.body;
    const level = await Level.findByIdAndUpdate(
      req.params.id,
      { name, description, order, createdBy, icon, passingScore },
      { new: true }
    );
    if (!level) {
      return res.status(404).json({ error: 'Level not found' });
    }
    res.json(level);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update level' });
  }
});

// ADMIN: Delete a level
router.delete('/:id', async (req, res) => {
  try {
    const level = await Level.findByIdAndDelete(req.params.id);
    if (!level) {
      return res.status(404).json({ error: 'Level not found' });
    }
    res.json({ message: 'Level deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete level' });
  }
});

// POST /api/levels/unlock - Unlock next level for user
router.post('/unlock', async (req, res) => {
  try {
    const { userId, currentLevelOrder } = req.body;
    if (!userId || typeof currentLevelOrder !== 'number') {
      return res.status(400).json({ error: 'userId and currentLevelOrder are required' });
    }
    // Find next level
    const nextLevel = await Level.findOne({ order: currentLevelOrder + 1 });
    if (!nextLevel) {
      return res.status(404).json({ error: 'No next level found' });
    }
    // Here you would update the user's unlocked levels (not implemented in User schema yet)
    // Example: await User.findByIdAndUpdate(userId, { $addToSet: { unlockedLevels: nextLevel._id } });
    res.json({ success: true, nextLevel });
  } catch (err) {
    res.status(500).json({ error: 'Failed to unlock next level' });
  }
});

export default router;
