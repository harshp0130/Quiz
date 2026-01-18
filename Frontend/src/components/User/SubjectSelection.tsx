import { ArrowRight, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";

interface SubjectSelectionProps {
  onSelect: (subjectId: string) => void;
  onBack: () => void;
  selectedLevel: string;
  onGoHome: () => void;
}


const SubjectSelection = ({ onSelect, onBack, selectedLevel, onGoHome }: SubjectSelectionProps) => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [levels, setLevels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const enabledSubjects = subjects.filter((s) => s.isEnabled);
  const selectedLevelData = levels.find((l) => l._id === selectedLevel);

  useEffect(() => {
    fetch("/api/subjects")
      .then((res) => res.json())
      .then((data) => {
        setSubjects(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
      {/* Header with Logo */}
      <header className="container mx-auto px-4 py-4">
        <Logo onClick={onGoHome} />
      </header>

      <div className="p-4 md:p-8 pt-0">
      <div className="max-w-6xl mx-auto">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Change Level
        </Button>

        <div className="text-center mb-10 animate-fade-in">
          <Badge variant="outline" className="mb-4 px-4 py-1.5 text-sm">
            {selectedLevelData?.icon} {selectedLevelData?.name} Level
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Select a Subject
          </h1>
          <p className="text-lg text-muted-foreground">
            Choose a subject to test your knowledge
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {loading ? (
            <div>Loading subjects...</div>
          ) : enabledSubjects.length === 0 ? (
            <div>No subjects available.</div>
          ) : enabledSubjects.map((subject, index) => (
            <Card
              key={subject._id || subject.id}
              className="group relative overflow-hidden border cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-card animate-slide-up"
              style={{ animationDelay: `${index * 60}ms` }}
              onClick={() => onSelect(subject._id || subject.id)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <CardContent className="p-5 relative">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">
                    {subject.icon}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {subject.questionsCount} Q
                  </Badge>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {subject.name}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2 min-h-[40px]">
                  {subject.description}
                </p>

                {/* Sub-categories if any */}
                {subject.subCategories && subject.subCategories.length > 0 && (
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-1">
                      {subject.subCategories.slice(0, 3).map((sub) => (
                        <span
                          key={sub.id}
                          className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground"
                        >
                          {sub.name}
                        </span>
                      ))}
                      {subject.subCategories.length > 3 && (
                        <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
                          +{subject.subCategories.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <BookOpen className="w-4 h-4" />
                    <span>Start Quiz</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-sm border">
            <span className="text-sm text-muted-foreground">
              📚 Questions adapt to your performance - weightage changes based on your answers!
            </span>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default SubjectSelection;
