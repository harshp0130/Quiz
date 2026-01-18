// Subject data for the Health Quiz system

export interface SubCategory {
  id: string;
  name: string;
  isEnabled: boolean;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  questionsCount: number;
  isEnabled: boolean;
  subCategories?: SubCategory[];
}

export const subjects: Subject[] = [
  {
    id: "mathematics",
    name: "Mathematics",
    description: "Numbers, algebra, geometry, and mathematical reasoning",
    icon: "🔢",
    color: "blue",
    questionsCount: 50,
    isEnabled: true,
    subCategories: [
      { id: "arithmetic", name: "Arithmetic", isEnabled: true },
      { id: "trigonometry", name: "Trigonometry", isEnabled: true },
      { id: "geometry", name: "Geometry", isEnabled: true },
      { id: "statistics", name: "Statistics", isEnabled: true },
    ],
  },
  {
    id: "logic",
    name: "Logic",
    description: "Reasoning, problem-solving, and logical thinking",
    icon: "🧩",
    color: "purple",
    questionsCount: 25,
    isEnabled: true,
  },
  {
    id: "computer-science",
    name: "Computer Science",
    description: "Programming, algorithms, and computing fundamentals",
    icon: "💻",
    color: "cyan",
    questionsCount: 30,
    isEnabled: true,
  },
  {
    id: "english",
    name: "English",
    description: "Grammar, vocabulary, and language comprehension",
    icon: "📖",
    color: "indigo",
    questionsCount: 35,
    isEnabled: true,
  },
  {
    id: "hindi",
    name: "Hindi",
    description: "Hindi language grammar and comprehension",
    icon: "🇮🇳",
    color: "orange",
    questionsCount: 30,
    isEnabled: true,
  },
  {
    id: "general-knowledge",
    name: "General Knowledge",
    description: "Current affairs, history, and general awareness",
    icon: "🌍",
    color: "teal",
    questionsCount: 40,
    isEnabled: true,
  },
  {
    id: "general-science",
    name: "General Science",
    description: "Physics, Chemistry, Biology fundamentals",
    icon: "🔬",
    color: "green",
    questionsCount: 45,
    isEnabled: true,
    subCategories: [
      { id: "physics", name: "Physics", isEnabled: true },
      { id: "chemistry", name: "Chemistry", isEnabled: true },
      { id: "biology", name: "Biology", isEnabled: true },
    ],
  },
  {
    id: "sanskrit",
    name: "Sanskrit",
    description: "Sanskrit language, grammar, and literature",
    icon: "📜",
    color: "amber",
    questionsCount: 20,
    isEnabled: true,
  },
  {
    id: "social-science",
    name: "Social Science",
    description: "History, Civics, Geography, and Law",
    icon: "⚖️",
    color: "rose",
    questionsCount: 40,
    isEnabled: true,
    subCategories: [
      { id: "history", name: "History", isEnabled: true },
      { id: "civics", name: "Civics", isEnabled: true },
      { id: "geography", name: "Geography", isEnabled: true },
      { id: "law", name: "Law", isEnabled: true },
    ],
  },
  {
    id: "commerce",
    name: "Commerce",
    description: "Accounts, Business Law, Marketing, and Sales",
    icon: "💼",
    color: "emerald",
    questionsCount: 35,
    isEnabled: true,
    subCategories: [
      { id: "accounts", name: "Accounts", isEnabled: true },
      { id: "business-law", name: "Business Law", isEnabled: true },
      { id: "marketing", name: "Marketing", isEnabled: true },
      { id: "sales", name: "Sales", isEnabled: true },
    ],
  },
];

// Weightage levels as per specification
export const weightageLevels = [
  {
    id: 1,
    name: "Very Easy",
    description: "For every correct answer weightage will decrease",
    value: 2,
  },
  {
    id: 2,
    name: "Easy",
    description: "For every incorrect answer weightage will increase",
    value: 4,
  },
  {
    id: 3,
    name: "Medium",
    description: "Standard difficulty level",
    value: 6,
  },
  {
    id: 4,
    name: "Hard",
    description: "Challenging questions",
    value: 8,
  },
  {
    id: 5,
    name: "Very Hard",
    description: "Expert level questions",
    value: 10,
  },
];

// Education levels as per specification
export const levels = [
  {
    id: "pre-primary",
    name: "Pre Primary",
    description: "Basic foundation for young learners (Ages 3-5)",
    passingScore: 40,
    icon: "🌱",
    color: "success",
  },
  {
    id: "primary",
    name: "Primary",
    description: "Elementary level concepts (Classes 1-5)",
    passingScore: 50,
    icon: "📗",
    color: "info",
  },
  {
    id: "secondary",
    name: "Secondary",
    description: "Middle school level (Classes 6-10)",
    passingScore: 60,
    icon: "📘",
    color: "warning",
  },
  {
    id: "higher-secondary",
    name: "Higher Secondary",
    description: "High school level (Classes 11-12)",
    passingScore: 70,
    icon: "📙",
    color: "destructive",
  },
  {
    id: "post-school",
    name: "Post School",
    description: "Graduate and competitive exam level",
    passingScore: 80,
    icon: "🎓",
    color: "primary",
  },
];
