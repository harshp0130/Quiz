// Leaderboard data for the Health Quiz system
export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  score: number;
  questionsAttempted: number;
  timeTaken: string;
  date: string;
  subject?: string;
  level?: string;
}

export const overallLeaderboard: LeaderboardEntry[] = [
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
  {
    id: "4",
    rank: 4,
    name: "Vikram Singh",
    score: 89,
    questionsAttempted: 12,
    timeTaken: "55:30",
    date: "2025-01-04",
  },
  {
    id: "5",
    rank: 5,
    name: "Meera Patel",
    score: 87,
    questionsAttempted: 14,
    timeTaken: "50:15",
    date: "2025-01-03",
  },
  {
    id: "6",
    rank: 6,
    name: "Arjun Kumar",
    score: 85,
    questionsAttempted: 11,
    timeTaken: "42:00",
    date: "2025-01-03",
  },
  {
    id: "7",
    rank: 7,
    name: "Sunita Rao",
    score: 82,
    questionsAttempted: 13,
    timeTaken: "58:20",
    date: "2025-01-02",
  },
  {
    id: "8",
    rank: 8,
    name: "Amit Joshi",
    score: 80,
    questionsAttempted: 12,
    timeTaken: "47:55",
    date: "2025-01-02",
  },
  {
    id: "9",
    rank: 9,
    name: "Kavitha Menon",
    score: 78,
    questionsAttempted: 10,
    timeTaken: "35:40",
    date: "2025-01-01",
  },
  {
    id: "10",
    rank: 10,
    name: "Rajesh Gupta",
    score: 75,
    questionsAttempted: 11,
    timeTaken: "51:00",
    date: "2025-01-01",
  },
];

export const subjectLeaderboards: Record<string, LeaderboardEntry[]> = {
  nutrition: [
    { id: "n1", rank: 1, name: "Dr. Priya Sharma", score: 100, questionsAttempted: 10, timeTaken: "25:00", date: "2025-01-05", subject: "nutrition" },
    { id: "n2", rank: 2, name: "Anita Desai", score: 95, questionsAttempted: 10, timeTaken: "28:30", date: "2025-01-04", subject: "nutrition" },
    { id: "n3", rank: 3, name: "Meera Patel", score: 90, questionsAttempted: 9, timeTaken: "22:15", date: "2025-01-03", subject: "nutrition" },
    { id: "n4", rank: 4, name: "Vikram Singh", score: 85, questionsAttempted: 9, timeTaken: "30:00", date: "2025-01-02", subject: "nutrition" },
    { id: "n5", rank: 5, name: "Sunita Rao", score: 80, questionsAttempted: 8, timeTaken: "26:45", date: "2025-01-01", subject: "nutrition" },
  ],
  fitness: [
    { id: "f1", rank: 1, name: "Rahul Verma", score: 98, questionsAttempted: 10, timeTaken: "20:00", date: "2025-01-05", subject: "fitness" },
    { id: "f2", rank: 2, name: "Arjun Kumar", score: 94, questionsAttempted: 10, timeTaken: "23:15", date: "2025-01-04", subject: "fitness" },
    { id: "f3", rank: 3, name: "Vikram Singh", score: 88, questionsAttempted: 9, timeTaken: "25:30", date: "2025-01-03", subject: "fitness" },
    { id: "f4", rank: 4, name: "Amit Joshi", score: 82, questionsAttempted: 8, timeTaken: "28:00", date: "2025-01-02", subject: "fitness" },
    { id: "f5", rank: 5, name: "Kavitha Menon", score: 78, questionsAttempted: 8, timeTaken: "24:20", date: "2025-01-01", subject: "fitness" },
  ],
  "mental-health": [
    { id: "m1", rank: 1, name: "Sunita Rao", score: 96, questionsAttempted: 10, timeTaken: "30:00", date: "2025-01-05", subject: "mental-health" },
    { id: "m2", rank: 2, name: "Dr. Priya Sharma", score: 92, questionsAttempted: 10, timeTaken: "32:45", date: "2025-01-04", subject: "mental-health" },
    { id: "m3", rank: 3, name: "Anita Desai", score: 88, questionsAttempted: 9, timeTaken: "28:15", date: "2025-01-03", subject: "mental-health" },
    { id: "m4", rank: 4, name: "Meera Patel", score: 84, questionsAttempted: 9, timeTaken: "35:00", date: "2025-01-02", subject: "mental-health" },
    { id: "m5", rank: 5, name: "Rajesh Gupta", score: 80, questionsAttempted: 8, timeTaken: "29:30", date: "2025-01-01", subject: "mental-health" },
  ],
  "human-body": [
    { id: "h1", rank: 1, name: "Dr. Priya Sharma", score: 100, questionsAttempted: 10, timeTaken: "22:00", date: "2025-01-05", subject: "human-body" },
    { id: "h2", rank: 2, name: "Rahul Verma", score: 94, questionsAttempted: 10, timeTaken: "26:30", date: "2025-01-04", subject: "human-body" },
    { id: "h3", rank: 3, name: "Arjun Kumar", score: 90, questionsAttempted: 9, timeTaken: "24:15", date: "2025-01-03", subject: "human-body" },
    { id: "h4", rank: 4, name: "Kavitha Menon", score: 86, questionsAttempted: 9, timeTaken: "28:00", date: "2025-01-02", subject: "human-body" },
    { id: "h5", rank: 5, name: "Amit Joshi", score: 82, questionsAttempted: 8, timeTaken: "25:45", date: "2025-01-01", subject: "human-body" },
  ],
  "healthy-habits": [
    { id: "hh1", rank: 1, name: "Meera Patel", score: 95, questionsAttempted: 10, timeTaken: "24:00", date: "2025-01-05", subject: "healthy-habits" },
    { id: "hh2", rank: 2, name: "Anita Desai", score: 90, questionsAttempted: 10, timeTaken: "27:30", date: "2025-01-04", subject: "healthy-habits" },
    { id: "hh3", rank: 3, name: "Sunita Rao", score: 86, questionsAttempted: 9, timeTaken: "25:15", date: "2025-01-03", subject: "healthy-habits" },
    { id: "hh4", rank: 4, name: "Vikram Singh", score: 82, questionsAttempted: 8, timeTaken: "22:00", date: "2025-01-02", subject: "healthy-habits" },
    { id: "hh5", rank: 5, name: "Rajesh Gupta", score: 78, questionsAttempted: 8, timeTaken: "26:30", date: "2025-01-01", subject: "healthy-habits" },
  ],
  "first-aid": [
    { id: "fa1", rank: 1, name: "Dr. Priya Sharma", score: 100, questionsAttempted: 10, timeTaken: "18:00", date: "2025-01-05", subject: "first-aid" },
    { id: "fa2", rank: 2, name: "Rahul Verma", score: 92, questionsAttempted: 10, timeTaken: "22:15", date: "2025-01-04", subject: "first-aid" },
    { id: "fa3", rank: 3, name: "Vikram Singh", score: 88, questionsAttempted: 9, timeTaken: "20:30", date: "2025-01-03", subject: "first-aid" },
    { id: "fa4", rank: 4, name: "Arjun Kumar", score: 84, questionsAttempted: 9, timeTaken: "24:00", date: "2025-01-02", subject: "first-aid" },
    { id: "fa5", rank: 5, name: "Amit Joshi", score: 80, questionsAttempted: 8, timeTaken: "21:45", date: "2025-01-01", subject: "first-aid" },
  ],
};

export const dailyQuizLeaderboard: LeaderboardEntry[] = [
  { id: "d1", rank: 1, name: "Rahul Verma", score: 100, questionsAttempted: 10, timeTaken: "08:45", date: "2025-01-06" },
  { id: "d2", rank: 2, name: "Dr. Priya Sharma", score: 95, questionsAttempted: 10, timeTaken: "10:20", date: "2025-01-06" },
  { id: "d3", rank: 3, name: "Arjun Kumar", score: 90, questionsAttempted: 10, timeTaken: "09:55", date: "2025-01-06" },
  { id: "d4", rank: 4, name: "Meera Patel", score: 85, questionsAttempted: 10, timeTaken: "11:30", date: "2025-01-06" },
  { id: "d5", rank: 5, name: "Anita Desai", score: 80, questionsAttempted: 10, timeTaken: "12:15", date: "2025-01-06" },
  { id: "d6", rank: 6, name: "Vikram Singh", score: 75, questionsAttempted: 10, timeTaken: "10:45", date: "2025-01-06" },
  { id: "d7", rank: 7, name: "Sunita Rao", score: 70, questionsAttempted: 10, timeTaken: "13:00", date: "2025-01-06" },
  { id: "d8", rank: 8, name: "Amit Joshi", score: 65, questionsAttempted: 10, timeTaken: "11:50", date: "2025-01-06" },
];

// Health tips to display on results
export const healthTips: string[] = [
  "🥗 Eat a rainbow of fruits and vegetables daily for optimal nutrition.",
  "💧 Stay hydrated! Drink water before you feel thirsty.",
  "🏃 Just 30 minutes of walking daily can improve your heart health.",
  "😴 Quality sleep is as important as diet and exercise for your health.",
  "🧘 Practice deep breathing for 5 minutes to reduce stress instantly.",
  "🌞 Get 15-20 minutes of sunlight daily for natural Vitamin D.",
  "🥜 Include healthy fats like nuts and seeds in your diet.",
  "📱 Take a digital detox before bedtime for better sleep.",
  "🥦 Fiber-rich foods improve digestion and gut health.",
  "🏋️ Strength training helps maintain muscle mass as you age.",
  "🧠 Challenge your brain with puzzles to keep it sharp.",
  "❤️ Regular health check-ups can detect issues early.",
];

export const getRandomHealthTip = (): string => {
  return healthTips[Math.floor(Math.random() * healthTips.length)];
};
