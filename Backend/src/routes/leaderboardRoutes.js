import express from 'express';

const router = express.Router();

// Mock data for demonstration
const overallLeaderboard = [
  {
    id: "1",
    rank: 1,
    name: "Dr. Priya Sharma",
    score: 98,
    questionsAttempted: 15,
    timeTaken: "45:23",
    date: "2025-01-05",
  },
  {
    id: "2",
    rank: 2,
    name: "Rahul Verma",
    score: 95,
    questionsAttempted: 14,
    timeTaken: "52:10",
    date: "2025-01-05",
  },
  {
    id: "3",
    rank: 3,
    name: "Anita Desai",
    score: 92,
    questionsAttempted: 13,
    timeTaken: "48:45",
    date: "2025-01-04",
  },
];

const subjectLeaderboards = {
  "math": [
    { id: "1", rank: 1, name: "Math Genius", score: 99, questionsAttempted: 10, timeTaken: "20:00", date: "2025-01-05" },
  ],
};

const dailyQuizLeaderboard = [
  { id: "1", rank: 1, name: "Daily Winner", score: 10, questionsAttempted: 10, timeTaken: "10:00", date: "2025-01-07" },
];

router.get('/overall', (req, res) => {
  res.json(overallLeaderboard);
});

router.get('/subject', (req, res) => {
  res.json(subjectLeaderboards);
});

router.get('/daily', (req, res) => {
  res.json(dailyQuizLeaderboard);
});

export default router;
