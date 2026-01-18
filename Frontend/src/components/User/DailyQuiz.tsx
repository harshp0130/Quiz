import { useState, useEffect } from "react";
import { Clock, Zap, ChevronLeft, CheckCircle2, XCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Question } from "@/data/questions";
import Logo from "@/components/Logo";

interface DailyQuizProps {
  onComplete: (result: DailyQuizResult) => void;
  onBack: () => void;
  userName: string;
}

export interface DailyQuizResult {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeTaken: number;
}

interface AnswerState {
  selectedOption: string | null;
  isSubmitted: boolean;
  isCorrect: boolean | null;
}



const DailyQuiz = ({ onComplete, onBack, userName }: DailyQuizProps) => {
  // Use window.dailyQuestions if available (set by admin mock), else fallback to []
  const [questions] = useState<Question[]>(() => {
    // @ts-ignore
    if (window.dailyQuestions && Array.isArray(window.dailyQuestions) && window.dailyQuestions.length > 0) {
      // Map admin mock questions to Question type (minimal fields)
      // Add dummy values for missing fields
      return window.dailyQuestions.map((q, idx) => ({
        id: `admin-daily-${idx}`,
        subjectId: "daily",
        level: "primary",
        weightageLevel: 1,
        currentWeightage: 2,
        timeLimit: 30,
        question: q.question,
        optionA: q.optionA,
        optionB: q.optionB,
        optionC: q.optionC,
        optionD: q.optionD,
        correctAnswer: q.correctAnswer,
        dateUploaded: new Date().toISOString(),
        totalAttempts: 0,
        correctAttempts: 0,
        incorrectAttempts: 0,
        nullAttempts: 0,
        explanation: "",
      }));
    }
    return [];
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>({
    selectedOption: null,
    isSubmitted: false,
    isCorrect: null,
  });
  const [isStarted, setIsStarted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const today = new Date().toLocaleDateString("en-US", { 
    weekday: "long", 
    month: "long", 
    day: "numeric" 
  });

  // Get options array from question
  const getOptions = (q: Question): { key: string; value: string }[] => [
    { key: "A", value: q.optionA },
    { key: "B", value: q.optionB },
    { key: "C", value: q.optionC },
    { key: "D", value: q.optionD },
  ];

  useEffect(() => {
    if (!isStarted) return;
    
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isStarted]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleOptionSelect = (optionKey: string) => {
    if (!answerState.isSubmitted) {
      setAnswerState({ ...answerState, selectedOption: optionKey });
    }
  };

  const handleSubmit = () => {
    if (answerState.selectedOption === null) return;

    const isCorrect = answerState.selectedOption === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      setScore((prev) => prev + 10);
      setCorrectAnswers((prev) => prev + 1);
    }

    setAnswerState({
      ...answerState,
      isSubmitted: true,
      isCorrect,
    });
  };

  const handleNext = () => {
    if (currentIndex >= questions.length - 1) {
      onComplete({
        score,
        totalQuestions: questions.length,
        correctAnswers,
        timeTaken: timeElapsed,
      });
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setAnswerState({
      selectedOption: null,
      isSubmitted: false,
      isCorrect: null,
    });
  };

  if (!isStarted) {
    if (!questions || questions.length === 0) {
      return (
        <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--gradient-hero)" }}>
          <Card className="max-w-md w-full animate-scale-in">
            <CardContent className="p-8 text-center">
              <h1 className="text-2xl font-bold text-foreground mb-2">No Daily Quiz Available</h1>
              <p className="text-muted-foreground mb-6">The admin has not set today's daily quiz questions yet.</p>
              <Button variant="outline" onClick={onBack} className="mt-2">Back</Button>
            </CardContent>
          </Card>
        </div>
      );
    }
    return (
      <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
        {/* Header with Logo */}
        <header className="container mx-auto px-4 py-4">
          <Logo onClick={onBack} />
        </header>

        <div className="flex items-center justify-center p-4">
          <Card className="max-w-md w-full animate-scale-in">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Daily Challenge
              </h1>
              
              <div className="flex items-center justify-center gap-2 text-muted-foreground mb-6">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">{today}</span>
              </div>

              <div className="bg-muted rounded-xl p-4 mb-6 text-left">
                <h3 className="font-semibold text-foreground mb-3">Challenge Rules:</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    {DAILY_QUIZ_QUESTIONS} mixed questions from all topics
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Medium difficulty level
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    10 points per correct answer
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Compete for today's top spot!
                  </li>
                </ul>
              </div>

              <p className="text-sm text-muted-foreground mb-6">
                Ready to test your knowledge, {userName}?
              </p>

              <div className="flex gap-3">
                <Button variant="outline" onClick={onBack} className="flex-1">
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
                <Button 
                  onClick={() => setIsStarted(true)} 
                  className="flex-1"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  Start Challenge
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const options = getOptions(currentQuestion);

  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
      {/* Header with Logo */}
      <header className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Logo onClick={onBack} />
        <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full shadow-sm">
          <Clock className="w-5 h-5 text-muted-foreground" />
          <span className="font-mono font-bold text-foreground">{formatTime(timeElapsed)}</span>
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
            
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              <span className="font-semibold text-foreground">Daily Challenge</span>
            </div>
          </div>

        {/* Progress */}
        <Card className="mb-6 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Progress</span>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">{currentIndex + 1}/{questions.length}</Badge>
              <Badge className="bg-primary/10 text-primary border-0">{score} pts</Badge>
            </div>
          </div>
          <Progress value={((currentIndex + 1) / questions.length) * 100} className="h-2" />
        </Card>

        {/* Question Card */}
        <Card className="mb-6 overflow-hidden animate-scale-in">
          <CardContent className="p-6 md:p-8">
            <h2 className="text-lg md:text-xl font-semibold text-foreground mb-6 leading-relaxed">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {options.map((option) => {
                let optionClass = "border-2 border-border hover:border-primary/50 bg-card";
                let iconElement = null;

                if (answerState.isSubmitted) {
                  if (option.key === currentQuestion.correctAnswer) {
                    optionClass = "border-2 border-success bg-success/10";
                    iconElement = <CheckCircle2 className="w-5 h-5 text-success" />;
                  } else if (option.key === answerState.selectedOption && !answerState.isCorrect) {
                    optionClass = "border-2 border-destructive bg-destructive/10";
                    iconElement = <XCircle className="w-5 h-5 text-destructive" />;
                  }
                } else if (answerState.selectedOption === option.key) {
                  optionClass = "border-2 border-primary bg-primary/10";
                }

                return (
                  <button
                    key={option.key}
                    onClick={() => handleOptionSelect(option.key)}
                    disabled={answerState.isSubmitted}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-200 flex items-center justify-between ${optionClass} ${
                      !answerState.isSubmitted ? "cursor-pointer" : "cursor-default"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-sm font-medium">
                        {option.key}
                      </span>
                      <span className="text-foreground">{option.value}</span>
                    </div>
                    {iconElement}
                  </button>
                );
              })}
            </div>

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
                    {answerState.isCorrect ? "Correct! +10 points" : "Incorrect"}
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
              disabled={answerState.selectedOption === null}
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
              {currentIndex >= questions.length - 1 ? "See Results" : "Next Question"}
            </Button>
          )}
        </div>
      </div>
      </div>
    </div>
  );
};

export default DailyQuiz;
