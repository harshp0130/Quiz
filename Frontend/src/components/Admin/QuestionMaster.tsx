import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const QuestionMaster = () => {
  const [questions, setQuestions] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [levels, setLevels] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSubject, setFilterSubject] = useState("all");
  const [filterLevel, setFilterLevel] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<any | null>(null);

  const [formData, setFormData] = useState({
    level: "",
    subjectId: "",
    weightageLevel: 3,
    currentWeightage: 6,
    timeLimit: 30,
    questionText: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswers: [] as string[], // Array of correct answer letters
    explanation: "",
  });

  const { toast } = useToast();

  // 🔄 Load data
  useEffect(() => {
    const loadData = async () => {
      try {
        const [qRes, sRes, lRes] = await Promise.all([
          fetch("/api/questions"),
          fetch("/api/subjects"),
          fetch("/api/levels"),
        ]);
        if (!qRes.ok || !sRes.ok || !lRes.ok) {
          throw new Error('Failed to fetch data');
        }
        const [q, s, l] = await Promise.all([
          qRes.json(),
          sRes.json(),
          lRes.json(),
        ]);
        setQuestions(Array.isArray(q) ? q : []);
        setSubjects(Array.isArray(s) ? s : []);
        setLevels(Array.isArray(l) ? l : []);
      } catch (error) {
        console.error('Error loading data:', error);
        setQuestions([]);
        setSubjects([]);
        setLevels([]);
      }
    };
    loadData();
  }, []);

  // Filtered subjects based on selected level
  const filteredSubjects = subjects.filter(s => s.levelId === formData.level);

  // Selected subject for sub-category logic (though sub-categories are removed)
  const selectedSubject = subjects.find(s => s._id === formData.subjectId);

  // Filtered subjects for filter dropdown based on selected level
  const filteredSubjectsForFilter = filterLevel === "all"
    ? subjects
    : subjects.filter(s => s.levelId === filterLevel);

  // 🔍 Filters
  const filteredQuestions = (questions || []).filter((q) => {
    const matchesSearch =
      q.questionText?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false;

    const matchesSubject =
      filterSubject === "all" ||
      q.subject?._id === filterSubject;

    const matchesLevel =
      filterLevel === "all" ||
      q.level?._id === filterLevel;

    return matchesSearch && matchesSubject && matchesLevel;
  });

  const handleOpenDialog = (q?: any) => {
    if (q) {
      setEditingQuestion(q);
      setFormData({
        level: q.level?._id || q.level,
        subjectId: q.subject?._id || q.subjectId || "",
        weightageLevel: q.weightageLevel,
        currentWeightage: q.currentWeightage,
        timeLimit: q.timeLimit,
        questionText: q.questionText,
        optionA: q.options ? q.options[0] : q.optionA || "",
        optionB: q.options ? q.options[1] : q.optionB || "",
        optionC: q.options ? q.options[2] : q.optionC || "",
        optionD: q.options ? q.options[3] : q.optionD || "",
        correctAnswers: Array.isArray(q.correctAnswers) ? q.correctAnswers : (q.correctAnswer ? [q.correctAnswer] : []),
        explanation: q.explanation || "",
      });
    } else {
      setEditingQuestion(null);
      setFormData({
        level: "",
        subjectId: "",
        weightageLevel: 3,
        currentWeightage: 6,
        timeLimit: 30,
        questionText: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctAnswers: [],
        explanation: "",
      });
    }
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formData.level || !formData.subjectId || !formData.questionText.trim()) {
      toast({
        title: "Error",
        description: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }

    if (formData.correctAnswers.length === 0) {
      toast({
        title: "Error",
        description: "Please select at least one correct answer",
        variant: "destructive",
      });
      return;
    }

    const url = editingQuestion
      ? `/api/questions/${editingQuestion._id}`
      : "/api/questions";

    const method = editingQuestion ? "PUT" : "POST";

    // Map formData to backend expected format
    const requestData = {
      subjectId: formData.subjectId,
      level: formData.level,
      question: formData.questionText,
      optionA: formData.optionA,
      optionB: formData.optionB,
      optionC: formData.optionC,
      optionD: formData.optionD,
      correctAnswers: formData.correctAnswers,
      weightageLevel: formData.weightageLevel,
      currentWeightage: formData.currentWeightage,
      timeLimit: formData.timeLimit,
      explanation: formData.explanation,
    };

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestData),
    });

    setQuestions(await fetch("/api/questions").then((r) => r.json()));
    setIsDialogOpen(false);
    toast({ title: "Success", description: "Saved successfully" });
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/questions/${id}`, { method: "DELETE" });
    setQuestions(await fetch("/api/questions").then((r) => r.json()));
    toast({ title: "Deleted", description: "Question removed" });
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Question Master</h1>
          <p className="text-muted-foreground">Manage quiz questions</p>
        </div>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="w-4 h-4 mr-2" /> Add Question
        </Button>
      </div>

      {/* Filters */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Input
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <Select value={filterSubject} onValueChange={setFilterSubject}>
          <SelectTrigger>
            <SelectValue placeholder="Subject" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem key="all-subjects" value="all">
              All Subjects
            </SelectItem>
            {filteredSubjectsForFilter.map((s) => (
              <SelectItem key={s._id} value={s._id}>
                {s.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filterLevel} onValueChange={setFilterLevel}>
          <SelectTrigger>
            <SelectValue placeholder="Level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem key="all-levels" value="all">
              All Levels
            </SelectItem>
            {levels.map((l) => (
              <SelectItem key={l._id} value={l._id}>
                {l.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Question List */}
      <div className="space-y-4">
        {filteredQuestions.map((q) => (
          <Card key={q._id}>
            <CardContent className="p-4">
              <div className="flex justify-between">
                <div>
                  <p className="font-medium mb-2">{q.questionText}</p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge>{q.subject?.name || q.subjectId}</Badge>
                    <Badge>{q.level?.name || q.level}</Badge>
                    <Badge>{q.currentWeightage} pts</Badge>
                    <Badge>{q.timeLimit}s</Badge>
                    <Badge variant="outline" className="text-success">
                      Correct: {Array.isArray(q.correctAnswers) ? q.correctAnswers.join(", ") : q.correctAnswer || "None"}
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleOpenDialog(q)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-destructive"
                    onClick={() => handleDelete(q._id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingQuestion ? "Edit Question" : "Add New Question"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Level</Label>
              <Select
                value={formData.level}
                onValueChange={(val) => setFormData({ ...formData, level: val, subjectId: "" })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select level first" />
                </SelectTrigger>
                <SelectContent>
                  {(levels || []).map((l) => (
                    <SelectItem key={l._id} value={l._id}>
                      {l.icon} {l.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Subject</Label>
                <Select
                  value={formData.subjectId}
                  onValueChange={(val) => setFormData({ ...formData, subjectId: val })}
                  disabled={!formData.level}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={formData.level ? "Select subject" : "Select level first"} />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredSubjects.map((s) => (
                      <SelectItem key={s._id} value={s._id}>
                        {s.icon} {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Weightage Level</Label>
                <Select
                  value={String(formData.weightageLevel)}
                  onValueChange={(val) => {
                    const wLevel = parseInt(val);
                    const wValue = wLevel === 1 ? 2 : wLevel === 2 ? 4 : wLevel === 3 ? 6 : wLevel === 4 ? 8 : 10;
                    setFormData({ ...formData, weightageLevel: wLevel, currentWeightage: wValue });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem key="1" value="1">Very Easy (2 pts)</SelectItem>
                    <SelectItem key="2" value="2">Easy (4 pts)</SelectItem>
                    <SelectItem key="3" value="3">Medium (6 pts)</SelectItem>
                    <SelectItem key="4" value="4">Hard (8 pts)</SelectItem>
                    <SelectItem key="5" value="5">Very Hard (10 pts)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Current Weightage (2-10)</Label>
                <Input
                  type="number"
                  min={2}
                  max={10}
                  value={formData.currentWeightage}
                  onChange={(e) => setFormData({ ...formData, currentWeightage: parseInt(e.target.value) || 2 })}
                />
              </div>
              <div className="space-y-2">
                <Label>Time Limit (seconds)</Label>
                <Input
                  type="number"
                  min={10}
                  max={300}
                  value={formData.timeLimit}
                  onChange={(e) => setFormData({ ...formData, timeLimit: parseInt(e.target.value) || 30 })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Question</Label>
              <Textarea
                value={formData.questionText}
                onChange={(e) => setFormData({ ...formData, questionText: e.target.value })}
                placeholder="Enter the question"
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label>Options</Label>
              {(["A", "B", "C", "D"] as const).map((key) => (
                <div key={key} className="flex items-center gap-2">
                  <span className="w-6 text-center font-medium">{key}.</span>
                  <Input
                    value={formData[`option${key}` as keyof typeof formData] as string}
                    onChange={(e) => setFormData({ ...formData, [`option${key}`]: e.target.value })}
                    placeholder={`Option ${key}`}
                    className={formData.correctAnswers.includes(key) ? "border-success" : ""}
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant={formData.correctAnswers.includes(key) ? "default" : "outline"}
                    onClick={() => {
                      const newCorrectAnswers = formData.correctAnswers.includes(key)
                        ? formData.correctAnswers.filter(ans => ans !== key)
                        : [...formData.correctAnswers, key];
                      setFormData({ ...formData, correctAnswers: newCorrectAnswers });
                    }}
                    className={formData.correctAnswers.includes(key) ? "bg-success hover:bg-success/90" : ""}
                  >
                    ✓
                  </Button>
                </div>
              ))}
              <p className="text-xs text-muted-foreground">Click ✓ to mark correct answers (multiple allowed)</p>
            </div>

            <div className="space-y-2">
              <Label>Explanation</Label>
              <Textarea
                value={formData.explanation}
                onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                placeholder="Explain why this is the correct answer"
                rows={2}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} style={{ background: "var(--gradient-primary)" }}>
              {editingQuestion ? "Update" : "Add"} Question
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default QuestionMaster;
