import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Save, Zap, RefreshCw, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface DailyQuizConfig {
  numberOfQuestions: number;
  difficulty: "easy" | "medium" | "hard" | "mixed";
  resetType: "daily" | "weekly";
  timePerQuestion: number;
}

// Mock structure for a daily quiz question
interface DailyQuizQuestion {
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: "A" | "B" | "C" | "D";
}

const DailyQuizMaster = () => {
  const [config, setConfig] = useState<DailyQuizConfig>({
    numberOfQuestions: 10,
    difficulty: "medium",
    resetType: "daily",
    timePerQuestion: 30,
  });

  // State for daily quiz questions (mock, local only)
  const [dailyQuestions, setDailyQuestions] = useState<DailyQuizQuestion[]>([]);
    // Expose to window for user quiz (mock only)
    if (typeof window !== 'undefined') {
      window.dailyQuestions = dailyQuestions;
    }
  const [newQuestion, setNewQuestion] = useState<DailyQuizQuestion>({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "A",
  });
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const handleAddQuestion = () => {
    if (
      !newQuestion.question.trim() ||
      !newQuestion.optionA.trim() ||
      !newQuestion.optionB.trim() ||
      !newQuestion.optionC.trim() ||
      !newQuestion.optionD.trim()
    ) {
      toast({ title: "Error", description: "Please fill all fields for the question." });
      return;
    }
    setDailyQuestions([...dailyQuestions, newQuestion]);
    setNewQuestion({
      question: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      correctAnswer: "A",
    });
    toast({ title: "Added", description: "Question added to daily quiz (mock)." });
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Saved",
        description: "Daily Quiz configuration updated successfully",
      });
    }, 500);
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "easy":
        return "bg-success/10 text-success border-success/30";
      case "medium":
        return "bg-warning/10 text-warning border-warning/30";
      case "hard":
        return "bg-destructive/10 text-destructive border-destructive/30";
      default:
        return "bg-primary/10 text-primary border-primary/30";
    }
  };

  return (
    <div className="animate-fade-in max-w-3xl">
      {/* Daily Quiz Question Entry Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Add Daily Quiz Questions (Mock)</CardTitle>
          <CardDescription>Enter questions for today's daily quiz. This is mock data only.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Question</Label>
            <Textarea
              value={newQuestion.question}
              onChange={e => setNewQuestion({ ...newQuestion, question: e.target.value })}
              placeholder="Enter the quiz question"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Option A</Label>
              <Input value={newQuestion.optionA} onChange={e => setNewQuestion({ ...newQuestion, optionA: e.target.value })} placeholder="Option A" />
            </div>
            <div>
              <Label>Option B</Label>
              <Input value={newQuestion.optionB} onChange={e => setNewQuestion({ ...newQuestion, optionB: e.target.value })} placeholder="Option B" />
            </div>
            <div>
              <Label>Option C</Label>
              <Input value={newQuestion.optionC} onChange={e => setNewQuestion({ ...newQuestion, optionC: e.target.value })} placeholder="Option C" />
            </div>
            <div>
              <Label>Option D</Label>
              <Input value={newQuestion.optionD} onChange={e => setNewQuestion({ ...newQuestion, optionD: e.target.value })} placeholder="Option D" />
            </div>
          </div>
          <div>
            <Label>Correct Answer</Label>
            <select
              className="block w-full mt-1 border rounded-md p-2 bg-background"
              value={newQuestion.correctAnswer}
              onChange={e => setNewQuestion({ ...newQuestion, correctAnswer: e.target.value as any })}
            >
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>
          </div>
          <div className="flex justify-end">
            <Button onClick={handleAddQuestion} type="button">Add Question</Button>
          </div>
          {dailyQuestions.length > 0 && (
            <div className="mt-6">
              <Label className="mb-2 block">Questions Added (Mock)</Label>
              <ul className="space-y-2">
                {dailyQuestions.map((q, idx) => (
                  <li key={idx} className="p-3 border rounded-md bg-muted/30">
                    <div className="font-medium mb-1">Q{idx + 1}: {q.question}</div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                      <span>A: {q.optionA}</span>
                      <span>B: {q.optionB}</span>
                      <span>C: {q.optionC}</span>
                      <span>D: {q.optionD}</span>
                    </div>
                    <div className="text-xs mt-1">Correct: <span className="font-semibold">{q.correctAnswer}</span></div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Daily Quiz Master</h1>
        <p className="text-muted-foreground">Configure the daily challenge settings</p>
      </div>

      {/* Status Card */}
      <Card className="mb-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">Daily Quiz Status</p>
                <p className="text-sm text-muted-foreground">Last reset: Today at 12:00 AM</p>
              </div>
            </div>
            <Badge className="bg-success text-success-foreground">Active</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quiz Configuration</CardTitle>
          <CardDescription>Define daily quiz parameters</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Number of Questions */}
          <div className="space-y-3">
            <Label>Number of Questions</Label>
            <div className="flex items-center gap-4">
              <Slider
                value={[config.numberOfQuestions]}
                onValueChange={([val]) => setConfig({ ...config, numberOfQuestions: val })}
                min={5}
                max={20}
                step={1}
                className="flex-1"
              />
              <span className="w-16 text-center font-bold text-foreground text-xl">
                {config.numberOfQuestions}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Questions will be randomly selected from all subjects
            </p>
          </div>

          {/* Difficulty Selection */}
          <div className="space-y-3">
            <Label>Difficulty Level</Label>
            <RadioGroup
              value={config.difficulty}
              onValueChange={(val) => setConfig({ ...config, difficulty: val as any })}
              className="grid grid-cols-2 md:grid-cols-4 gap-3"
            >
              {["easy", "medium", "hard", "mixed"].map((diff) => (
                <div key={diff}>
                  <RadioGroupItem value={diff} id={diff} className="peer sr-only" />
                  <Label
                    htmlFor={diff}
                    className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 ${
                      config.difficulty !== diff ? "border-border hover:border-muted-foreground" : ""
                    }`}
                  >
                    <span className={`text-lg mb-1 ${getDifficultyColor(diff)} px-2 py-0.5 rounded-md capitalize`}>
                      {diff}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {diff === "easy" && "Beginner friendly"}
                      {diff === "medium" && "Balanced challenge"}
                      {diff === "hard" && "Expert level"}
                      {diff === "mixed" && "All difficulties"}
                    </span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Time Per Question */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Time Per Question (seconds)
            </Label>
            <div className="flex items-center gap-4">
              <Slider
                value={[config.timePerQuestion]}
                onValueChange={([val]) => setConfig({ ...config, timePerQuestion: val })}
                min={15}
                max={60}
                step={5}
                className="flex-1"
              />
              <span className="w-16 text-center font-bold text-foreground text-xl">
                {config.timePerQuestion}s
              </span>
            </div>
          </div>

          {/* Reset Type */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Reset Schedule
            </Label>
            <RadioGroup
              value={config.resetType}
              onValueChange={(val) => setConfig({ ...config, resetType: val as any })}
              className="grid grid-cols-2 gap-3"
            >
              <div>
                <RadioGroupItem value="daily" id="daily" className="peer sr-only" />
                <Label
                  htmlFor="daily"
                  className="flex items-center justify-center gap-2 p-4 border-2 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 border-border hover:border-muted-foreground"
                >
                  <span className="text-2xl">🌅</span>
                  <div>
                    <p className="font-medium">Daily</p>
                    <p className="text-xs text-muted-foreground">Resets every midnight</p>
                  </div>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="weekly" id="weekly" className="peer sr-only" />
                <Label
                  htmlFor="weekly"
                  className="flex items-center justify-center gap-2 p-4 border-2 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 border-border hover:border-muted-foreground"
                >
                  <span className="text-2xl">📅</span>
                  <div>
                    <p className="font-medium">Weekly</p>
                    <p className="text-xs text-muted-foreground">Resets every Monday</p>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Summary */}
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <Label className="text-muted-foreground mb-3 block">Configuration Summary</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-foreground">{config.numberOfQuestions}</p>
                  <p className="text-xs text-muted-foreground">Questions</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground capitalize">{config.difficulty}</p>
                  <p className="text-xs text-muted-foreground">Difficulty</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{config.timePerQuestion}s</p>
                  <p className="text-xs text-muted-foreground">Per Question</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground capitalize">{config.resetType}</p>
                  <p className="text-xs text-muted-foreground">Reset</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end pt-4 border-t border-border">
            <Button
              onClick={handleSave}
              disabled={isSaving}
              style={{ background: "var(--gradient-primary)" }}
            >
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? "Saving..." : "Save Configuration"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DailyQuizMaster;
