import { useState, useEffect } from "react";
import { Clock, ChevronLeft, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

import { Question, getNextWeightage, LevelType } from "@/data/questions";
import Logo from "@/components/Logo";

interface QuizProps {
  subjectId: string;
  level: string;
  onComplete: (result: QuizResult) => void;
  onBack: () => void;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeTaken: number;
  subjectId: string;
  level: string;
}

interface AnswerState {
  selectedOptions: string[];
  isSubmitted: boolean;
  isCorrect: boolean | null;
}

const Quiz = ({ subjectId, level, onComplete, onBack }: QuizProps) => {
  const [subject, setSubject] = useState<any>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [levelData, setLevelData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch(`/api/subjects`).then((res) => res.json()),
      fetch(`/api/questions?subject=${subjectId}&level=${level}`).then((res) => res.json()),
      fetch(`/api/levels`).then((res) => res.json())
    ]).then(([subjectsData, questionsData, levelsData]) => {
      setSubject(subjectsData.find((s: any) => (s._id || s.id) === subjectId));
      setQuestions(questionsData);
      setLevelData(levelsData.find((l: any) => l._id === level));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [subjectId, level]);

  // ...existing code...
  const quizQuestions = questions;
  const availableQuestions = quizQuestions.length >= 3 ? quizQuestions : questions;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [currentWeightage, setCurrentWeightage] = useState(5);
  const [globalTime, setGlobalTime] = useState(60 * 60); // 60 minutes in seconds
  const [questionTime, setQuestionTime] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>({
    selectedOptions: [],
    isSubmitted: false,
    isCorrect: null,
  });
  const [startTime] = useState(Date.now());

  const currentQuestion: Question | undefined = availableQuestions[currentIndex];
  const maxScore = 100;
  const minWeightage = 2;
  const maxWeightage = 10;

  // Check if current question has multiple correct answers
  const hasMultipleAnswers = currentQuestion && Array.isArray(currentQuestion.correctAnswers) && currentQuestion.correctAnswers.length > 1;

  // Get options array from question
  const getOptions = (q: any): { key: string; value: string }[] => {
    if (q.options && Array.isArray(q.options)) {
      return q.options.map((option: string, index: number) => ({
        key: String.fromCharCode(65 + index), // A, B, C, D
        value: option
      }));
    }
    // Fallback for old format
    return [
      { key: "A", value: q.optionA || "" },
      { key: "B", value: q.optionB || "" },
      { key: "C", value: q.optionC || "" },
      { key: "D", value: q.optionD || "" },
    ];
  };

  // Global timer countdown
  useEffect(() => {
    if (globalTime <= 0 || score >= maxScore) {
      const timeTaken = Math.floor((Date.now() - startTime) / 1000);
      onComplete({
        score: Math.min(score, maxScore),
        totalQuestions: currentIndex + (answerState.isSubmitted ? 1 : 0),
        correctAnswers,
        timeTaken,
        subjectId,
        level,
      });
      return;
    }

    const timer = setInterval(() => {
      setGlobalTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [globalTime, score, maxScore, onComplete, correctAnswers, subjectId, level, startTime, currentIndex, answerState.isSubmitted]);

  // Question timer
  useEffect(() => {
    if (!answerState.isSubmitted && currentQuestion) {
      const timer = setInterval(() => {
        setQuestionTime((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [answerState.isSubmitted, currentQuestion]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const getTimerClass = (remaining: number): string => {
    if (remaining <= 60) return "timer-danger";
    if (remaining <= 300) return "timer-warning";
    return "timer-normal";
  };

  const handleOptionSelect = (optionKey: string) => {
    if (!answerState.isSubmitted) {
      setAnswerState({ ...answerState, selectedOption: optionKey });
    }
  };

  const handleSubmit = () => {
    if (answerState.selectedOptions.length === 0 || !currentQuestion) return;

    const correctAnswers = currentQuestion.correctAnswers || [currentQuestion.correctAnswer];
    let isCorrect = false;

    if (hasMultipleAnswers) {
      // For multiple answers: must select all correct and no incorrect
      const allCorrectSelected = correctAnswers.every(ans => answerState.selectedOptions.includes(ans));
      const noIncorrectSelected = answerState.selectedOptions.every(ans => correctAnswers.includes(ans));
      isCorrect = allCorrectSelected && noIncorrectSelected;
    } else {
      // For single answer: just check if selected option is correct
      isCorrect = correctAnswers.includes(answerState.selectedOptions[0]);
    }

    if (isCorrect) {
      const newScore = Math.min(score + currentWeightage, maxScore);
      setScore(newScore);
      setCorrectAnswers((prev) => prev + 1);
      // Increase weightage for next question
      setCurrentWeightage(getNextWeightage(currentWeightage, true, minWeightage, maxWeightage));
    } else {
      // Decrease weightage for next question
      setCurrentWeightage(getNextWeightage(currentWeightage, false, minWeightage, maxWeightage));
    }

    setAnswerState({
      ...answerState,
      isSubmitted: true,
      isCorrect,
    });
  };

  const handleNext = () => {
    // Check if quiz should end
    if (score >= maxScore || currentIndex >= availableQuestions.length - 1) {
      const timeTaken = Math.floor((Date.now() - startTime) / 1000);
      onComplete({
        score: Math.min(score, maxScore),
        totalQuestions: currentIndex + 1,
        correctAnswers,
        timeTaken,
        subjectId,
        level,
      });
      return;
    }

    // Move to next question
    setCurrentIndex((prev) => prev + 1);
    setQuestionTime(0);
    setAnswerState({
      selectedOption: null,
      isSubmitted: false,
      isCorrect: null,
    });
  };

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "var(--gradient-hero)" }}>
        <Card className="max-w-md w-full text-center p-8">
          <AlertCircle className="w-12 h-12 text-warning mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">No Questions Available</h2>
          <p className="text-muted-foreground mb-4">
            There are no questions available for this subject and level combination.
          </p>
          <Button onClick={onBack}>Go Back</Button>
        </Card>
      </div>
    );
  }

  const options = getOptions(currentQuestion);

  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
      {/* Header with Logo */}
      <header className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Logo onClick={onBack} />
        <div className={`flex items-center gap-2 px-4 py-2 bg-card rounded-full shadow-sm ${getTimerClass(globalTime)}`}>
          <Clock className="w-5 h-5" />
          <span className="font-mono font-bold">{formatTime(globalTime)}</span>
        </div>
      </header>

      <div className="p-4 md:p-6 pt-0">
      <div className="max-w-3xl mx-auto">
        {/* Exit Button */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-muted-foreground"
          >
            <ChevronLeft className="w-5 h-5" />
            Exit Quiz
          </Button>
        </div>

        {/* Progress and Score */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Score</span>
              <Badge variant="secondary">{score}/{maxScore}</Badge>
            </div>
            <Progress value={(score / maxScore) * 100} className="h-2" />
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Question</span>
              <Badge variant="outline">{currentIndex + 1}/{availableQuestions.length}</Badge>
            </div>
            <Progress value={((currentIndex + 1) / availableQuestions.length) * 100} className="h-2" />
          </Card>
        </div>

        {/* Subject and Weightage Info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">{subject?.icon}</span>
            <span className="font-medium text-foreground">{subject?.name}</span>
            <Badge variant="outline">{levelData?.icon || '🎯'} {levelData?.name}</Badge>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-primary/10 text-primary border-0">
              +{currentWeightage} points
            </Badge>
            <div className="text-sm text-muted-foreground">
              ⏱️ {formatTime(questionTime)}
            </div>
          </div>
        </div>

        {/* Question Card */}
        <Card className="mb-6 overflow-hidden animate-scale-in">
          <CardContent className="p-6 md:p-8">
            <h2 className="text-lg md:text-xl font-semibold text-foreground mb-6 leading-relaxed">
              {currentQuestion.questionText || currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {options.map((option) => {
                let optionClass = "border-2 border-border hover:border-primary/50 bg-card";
                let iconElement = null;
                const isSelected = answerState.selectedOptions.includes(option.key);

                if (answerState.isSubmitted) {
                  const correctAnswers = currentQuestion.correctAnswers || [currentQuestion.correctAnswer];
                  if (correctAnswers.includes(option.key)) {
                    optionClass = "border-2 border-success bg-success/10";
                    iconElement = <CheckCircle2 className="w-5 h-5 text-success" />;
                  } else if (isSelected && !answerState.isCorrect) {
                    optionClass = "border-2 border-destructive bg-destructive/10";
                    iconElement = <XCircle className="w-5 h-5 text-destructive" />;
                  }
                } else if (isSelected) {
                  optionClass = "border-2 border-primary bg-primary/10";
                }

                return (
                  <div
                    key={option.key}
                    onClick={() => !answerState.isSubmitted && handleOptionSelect(option.key)}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-200 flex items-center justify-between ${optionClass} ${
                      !answerState.isSubmitted ? "cursor-pointer" : "cursor-default"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {hasMultipleAnswers ? (
                        <Checkbox
                          checked={isSelected}
                          disabled={answerState.isSubmitted}
                          onChange={() => {}} // Handled by parent onClick
                          className="pointer-events-none"
                        />
                      ) : (
                        <span className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-sm font-medium">
                          {option.key}
                        </span>
                      )}
                      <span className="text-foreground">{option.value}</span>
                    </div>
                    {iconElement}
                  </div>
                );
              })}
            </div>

            {/* Explanation after submission */}
            {answerState.isSubmitted && (
              <div className={`mt-6 p-4 rounded-xl ${
                answerState.isCorrect ? "bg-success/10 border border-success/30" : "bg-destructive/10 border border-destructive/30"
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  {answerState.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-success" />
                  ) : (
                    <XCircle className="w-5 h-5 text-destructive" />
                  )}
                  <span className={`font-semibold ${answerState.isCorrect ? "text-success" : "text-destructive"}`}>
                    {answerState.isCorrect ? "Correct!" : "Incorrect"}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {currentQuestion.explanation}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3">
          {!answerState.isSubmitted ? (
            <Button
              onClick={handleSubmit}
              disabled={answerState.selectedOptions.length === 0}
              className="px-8"
              style={{ background: "var(--gradient-primary)" }}
            >
              Submit Answer
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="px-8"
              style={{ background: "var(--gradient-primary)" }}
            >
              {currentIndex >= availableQuestions.length - 1 || score >= maxScore
                ? "See Results"
                : "Next Question"}
            </Button>
          )}
        </div>
      </div>
      </div>
    </div>
  );
};

export default Quiz;
