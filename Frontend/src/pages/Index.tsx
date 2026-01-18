import { useState } from "react";
import { Heart, Zap, Trophy, Settings, BookOpen, ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Registration from "@/components/User/Registration";
import LevelSelection from "@/components/User/LevelSelection";
import SubjectSelection from "@/components/User/SubjectSelection";
import Quiz, { QuizResult } from "@/components/User/Quiz";
import Result from "@/components/User/Result";
import Leaderboard from "@/components/User/Leaderboard";
import DailyQuiz, { DailyQuizResult } from "@/components/User/DailyQuiz";
import AdminDashboard from "@/components/Admin/AdminDashboard";
import AdminLogin from "@/components/Admin/AdminLogin";

type Screen = 
  | "home" 
  | "registration" 
  | "level-selection" 
  | "subject-selection" 
  | "quiz" 
  | "result" 
  | "leaderboard"
  | "daily-quiz"
  | "daily-result"
  | "admin-login"
  | "admin";

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [userData, setUserData] = useState<{ name: string } | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<string>("");
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [dailyResult, setDailyResult] = useState<DailyQuizResult | null>(null);

  const handleRegistration = (data: { name: string }) => {
    setUserData(data);
    setCurrentScreen("level-selection");
  };

  const handleLevelSelect = (level: string) => {
    setSelectedLevel(level);
    setCurrentScreen("subject-selection");
  };

  const handleSubjectSelect = (subjectId: string) => {
    setSelectedSubject(subjectId);
    setCurrentScreen("quiz");
  };

  const handleQuizComplete = (result: QuizResult) => {
    setQuizResult(result);
    setCurrentScreen("result");
  };

  const handleDailyQuizComplete = (result: DailyQuizResult) => {
    setDailyResult(result);
    setCurrentScreen("daily-result");
  };

  const handlePlayAgain = () => {
    setQuizResult(null);
    setCurrentScreen("subject-selection");
  };

  const handleGoHome = () => {
    setCurrentScreen("home");
    setQuizResult(null);
    setDailyResult(null);
  };


  // Admin login and dashboard
  if (currentScreen === "admin-login") {
    return <AdminLogin />;
  }
  if (currentScreen === "admin") {
    // Only allow if authenticated
    if (localStorage.getItem("admin-auth") === "true") {
      return <AdminDashboard onBack={handleGoHome} />;
    } else {
      setCurrentScreen("admin-login");
      return null;
    }
  }

  if (currentScreen === "registration") {
    return <Registration onComplete={handleRegistration} onGoHome={handleGoHome} />;
  }

  if (currentScreen === "level-selection" && userData) {
    return (
      <LevelSelection 
        onSelect={handleLevelSelect} 
        userName={userData.name} 
        onGoHome={handleGoHome}
        onBack={() => setCurrentScreen("registration")}
      />
    );
  }

  if (currentScreen === "subject-selection") {
    return (
      <SubjectSelection
        onSelect={handleSubjectSelect}
        onBack={() => setCurrentScreen("level-selection")}
        selectedLevel={selectedLevel}
        onGoHome={handleGoHome}
      />
    );
  }

  if (currentScreen === "quiz") {
    return (
      <Quiz
        subjectId={selectedSubject}
        level={selectedLevel}
        onComplete={handleQuizComplete}
        onBack={() => setCurrentScreen("subject-selection")}
      />
    );
  }

  if (currentScreen === "result" && quizResult && userData) {
    return (
      <Result
        result={quizResult}
        userName={userData.name}
        onPlayAgain={handlePlayAgain}
        onGoHome={handleGoHome}
        onViewLeaderboard={() => setCurrentScreen("leaderboard")}
      />
    );
  }

  if (currentScreen === "leaderboard") {
    return <Leaderboard onBack={handleGoHome} />;
  }

  if (currentScreen === "daily-quiz") {
    return (
      <DailyQuiz
        onComplete={handleDailyQuizComplete}
        onBack={handleGoHome}
        userName={userData?.name || "Guest"}
      />
    );
  }

  if (currentScreen === "daily-result" && dailyResult && userData) {
    return (
      <Result
        result={{ ...dailyResult, subjectId: "daily", level: "medium" }}
        userName={userData.name}
        onPlayAgain={() => setCurrentScreen("daily-quiz")}
        onGoHome={handleGoHome}
        onViewLeaderboard={() => setCurrentScreen("leaderboard")}
      />
    );
  }

  // Home Screen
  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
      {/* Header */}
      <header className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-foreground">Health Quiz</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => setCurrentScreen("leaderboard")}>
              <Trophy className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Leaderboard</span>
            </Button>
            <Button variant="outline" size="sm" onClick={() => setCurrentScreen("admin-login")}> 
              <Settings className="w-4 h-4 mr-1" />
              Admin
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Health & Wellness Quiz Platform</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Test Your
            <span className="text-gradient block">Health Knowledge</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Challenge yourself with adaptive quizzes on nutrition, fitness, mental health, and more. 
            Learn while you play!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              className="h-14 px-8 text-lg"
              style={{ background: "var(--gradient-primary)" }}
              onClick={() => setCurrentScreen("registration")}
            >
              <Play className="w-5 h-5 mr-2" />
              Start Quiz
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg"
              onClick={() => {
                if (!userData) {
                  setCurrentScreen("registration");
                } else {
                  setCurrentScreen("daily-quiz");
                }
              }}
            >
              <Zap className="w-5 h-5 mr-2" />
              Daily Challenge
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, title: "6+ Health Topics", desc: "Nutrition, Fitness, Mental Health & more" },
              { icon: Trophy, title: "Adaptive Scoring", desc: "Questions adjust to your performance" },
              { icon: Zap, title: "Daily Challenges", desc: "Compete on the daily leaderboard" },
            ].map((feature, i) => (
              <Card key={i} className="bg-card/80 backdrop-blur-sm border-border/50 card-hover">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center">
        <p className="text-sm text-muted-foreground">
          Inspired by <a href="https://swasthyachetna.com" target="_blank" rel="noopener" className="text-primary hover:underline">Swasthya Chetna</a> • Health Quiz Organiser System
        </p>
      </footer>
    </div>
  );
};

export default Index;
