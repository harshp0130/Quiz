import { useState, useEffect } from "react";
import { Award, Clock, Target, Home, RefreshCw, Trophy, Lightbulb, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { QuizResult } from "./Quiz";
import { subjects } from "@/data/subjects";
import { levels } from "@/data/subjects";
import { getRandomHealthTip } from "@/data/leaderboard";
import Logo from "@/components/Logo";

interface ResultProps {
  result: QuizResult;
  userName: string;
  onPlayAgain: () => void;
  onGoHome: () => void;
  onViewLeaderboard: () => void;
}

const Result = ({ result, userName, onPlayAgain, onGoHome, onViewLeaderboard }: ResultProps) => {
  const subject = subjects.find((s) => s.id === result.subjectId);
  const level = levels.find((l) => l.id === result.level);
  const healthTip = getRandomHealthTip();

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const getPerformanceMessage = (): { message: string; emoji: string; color: string } => {
    const percentage = result.score;
    
    if (percentage >= 90) {
      return { message: "Outstanding! You're a health expert!", emoji: "🏆", color: "text-success" };
    } else if (percentage >= 80) {
      return { message: "Excellent work! Great health knowledge!", emoji: "🌟", color: "text-success" };
    } else if (percentage >= 70) {
      return { message: "Good job! Keep learning!", emoji: "👍", color: "text-primary" };
    } else if (percentage >= 60) {
      return { message: "Nice effort! Room for improvement!", emoji: "📚", color: "text-warning" };
    } else if (percentage >= 50) {
      return { message: "Keep practicing! You're getting there!", emoji: "💪", color: "text-warning" };
    } else {
      return { message: "Don't give up! Try again!", emoji: "🌱", color: "text-muted-foreground" };
    }
  };

  const performance = getPerformanceMessage();
  const passed = level ? result.score >= level.passingScore : false;

  // No loading state needed here

  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
      {/* Header with Logo */}
      <header className="container mx-auto px-4 py-4">
        <Logo onClick={onGoHome} />
      </header>

      <div className="p-4 md:p-8 pt-0">
      <div className="max-w-2xl mx-auto">
        {/* Celebration Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="text-6xl mb-4">{performance.emoji}</div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Quiz Complete!
          </h1>
          <p className={`text-lg font-medium ${performance.color}`}>
            {performance.message}
          </p>
        </div>

        {/* Score Card */}
        <Card className="mb-6 overflow-hidden animate-slide-up">
          <div className="p-1" style={{ background: "var(--gradient-primary)" }} />
          <CardContent className="p-6">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-4">
                <span className="text-4xl font-bold text-primary">{result.score}</span>
              </div>
              <p className="text-muted-foreground">out of 100 points</p>
              
              {passed ? (
                <Badge className="mt-3 bg-success text-success-foreground">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Passed!
                </Badge>
              ) : (
                <Badge variant="secondary" className="mt-3">
                  Passing Score: {level?.passingScore}%
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-2 justify-center mb-6">
              <span className="text-xl">{subject?.icon}</span>
              <span className="font-medium">{subject?.name}</span>
              <Badge variant="outline" className="capitalize">{level?.name || result.level}</Badge>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted rounded-xl">
                <Target className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{result.correctAnswers}</p>
                <p className="text-xs text-muted-foreground">Correct</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-xl">
                <Award className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{result.totalQuestions}</p>
                <p className="text-xs text-muted-foreground">Attempted</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-xl">
                <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{formatTime(result.timeTaken)}</p>
                <p className="text-xs text-muted-foreground">Time</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Health Tip */}
        <Card className="mb-6 bg-primary/5 border-primary/20 animate-slide-up" style={{ animationDelay: "100ms" }}>
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Health Tip</h3>
                <p className="text-sm text-muted-foreground">{healthTip}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <Button
            variant="outline"
            onClick={onGoHome}
            className="h-12"
          >
            <Home className="w-5 h-5 mr-2" />
            Home
          </Button>
          <Button
            variant="outline"
            onClick={onViewLeaderboard}
            className="h-12"
          >
            <Trophy className="w-5 h-5 mr-2" />
            Leaderboard
          </Button>
          <Button
            onClick={onPlayAgain}
            className="h-12"
            style={{ background: "var(--gradient-primary)" }}
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Play Again
          </Button>
        </div>

        {/* User attribution */}
        <p className="text-center text-sm text-muted-foreground mt-8">
          Great effort, {userName}! Keep challenging yourself! 🌟
        </p>
      </div>
      </div>
    </div>
  );
};

export default Result;
