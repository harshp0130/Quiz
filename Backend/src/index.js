
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import subjectRoutes from './routes/subjectRoutes.js';
import questionRoutes from './routes/questionRoutes.js';
import dailyQuizRoutes from './routes/dailyQuizRoutes.js';
import levelRoutes from './routes/levelRoutes.js';
import leaderboardRoutes from './routes/leaderboardRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI).then(() => {
  console.log('MongoDB connected');
}).catch((err) => {
  console.error('MongoDB connection error:', err);
});

// Basic admin auth (concept level)
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  if (username === adminUsername && password === adminPassword) {
    return res.json({ success: true, message: 'Admin authenticated' });
  }
  res.status(401).json({ success: false, message: 'Invalid credentials' });
});



// Subjects API
app.use('/api/subjects', subjectRoutes);


// Questions API
app.use('/api/questions', questionRoutes);


// Daily Quiz API
app.use('/api/dailyquiz', dailyQuizRoutes);

// Level API
app.use('/api/levels', levelRoutes);

// Leaderboard API
app.use('/api/leaderboard', leaderboardRoutes);

// API base route
app.get('/api', (req, res) => {
  res.send('Quiz Backend API');
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
