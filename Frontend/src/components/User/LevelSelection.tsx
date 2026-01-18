import { useState, useEffect } from "react";
import { ArrowRight, GraduationCap, BookOpen, School, Award, Sparkles, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Logo from "@/components/Logo";

interface LevelSelectionProps {
  onSelect: (level: string) => void;
  userName: string;
  onGoHome: () => void;
  onBack: () => void;
}

interface Level {
  id: string;
  name: string;
  description: string;
  passingScore: number;
  icon: string;
  color: string;
}

const LevelSelection = ({ onSelect, userName, onGoHome, onBack }: LevelSelectionProps) => {
  const [levels, setLevels] = useState<Level[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/levels')
      .then(res => res.json())
      .then(data => {
        const mappedLevels: Level[] = data.map((level: any, index: number) => ({
          id: level._id,
          name: level.name,
          description: level.description,
          passingScore: level.passingScore,
          icon: level.icon || '🎯',
          color: getColorByOrder(level.order || index + 1)
        }));
        setLevels(mappedLevels);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const getColorByOrder = (order: number): string => {
    const colors = ['success', 'info', 'warning', 'destructive', 'primary'];
    return colors[(order - 1) % colors.length];
  };

  const levelIcons = {
    "pre-primary": Sparkles,
    "primary": BookOpen,
    "secondary": School,
    "higher-secondary": GraduationCap,
    "post-school": Award,
  };

  const levelColors = {
    success: "from-success/20 to-success/5 border-success/30 hover:border-success/50",
    info: "from-info/20 to-info/5 border-info/30 hover:border-info/50",
    warning: "from-warning/20 to-warning/5 border-warning/30 hover:border-warning/50",
    destructive: "from-destructive/20 to-destructive/5 border-destructive/30 hover:border-destructive/50",
    primary: "from-primary/20 to-primary/5 border-primary/30 hover:border-primary/50",
  };

  const levelTextColors = {
    success: "text-success",
    info: "text-info",
    warning: "text-warning",
    destructive: "text-destructive",
    primary: "text-primary",
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--gradient-hero)" }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading levels...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
      {/* Header with Logo */}
      <header className="container mx-auto px-4 py-4">
        <Logo onClick={onGoHome} />
      </header>

      <div className="p-4 md:p-8 pt-0">
        <div className="max-w-6xl mx-auto animate-fade-in">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-6 text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Back
          </Button>

          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Welcome, {userName}! 👋
            </h1>
            <p className="text-lg text-muted-foreground">
              Select your education level to begin the quiz
            </p>
          </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {levels.map((level, index) => {
            const Icon = levelIcons[level.name.toLowerCase().replace(/\s+/g, '-') as keyof typeof levelIcons] || BookOpen;
            const colorClass = levelColors[level.color as keyof typeof levelColors] || levelColors.primary;
            const textColor = levelTextColors[level.color as keyof typeof levelTextColors] || levelTextColors.primary;

            return (
              <Card
                key={level.id}
                className={`relative overflow-hidden border-2 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-2 bg-gradient-to-b ${colorClass}`}
                style={{ animationDelay: `${index * 80}ms` }}
                onClick={() => onSelect(level.id)}
              >
                <CardContent className="p-5 text-center">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-3 ${textColor} bg-card`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  
                  <div className="mb-2">
                    <span className="text-2xl">{level.icon}</span>
                  </div>

                  <h3 className={`text-lg font-bold mb-2 ${textColor}`}>
                    {level.name}
                  </h3>
                  
                  <p className="text-muted-foreground text-xs mb-4 min-h-[36px]">
                    {level.description}
                  </p>

                  <div className="bg-card/80 rounded-lg p-2 mb-4">
                    <p className="text-xs text-muted-foreground mb-0.5">Passing Score</p>
                    <p className={`text-xl font-bold ${textColor}`}>
                      {level.passingScore}%
                    </p>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className={`w-full group border-2 ${colorClass}`}
                    onClick={() => onSelect(level.id)}
                  >
                    Select
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quiz Rules Summary */}
        <div className="mt-10 bg-card rounded-xl p-6 border shadow-sm">
          <h2 className="text-lg font-semibold text-foreground mb-4 text-center">Quiz Rules</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="flex items-start gap-3 bg-muted/50 p-3 rounded-lg">
              <span className="text-lg">🎯</span>
              <div>
                <p className="font-medium text-foreground">Maximum Score</p>
                <p className="text-muted-foreground">100 marks</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-muted/50 p-3 rounded-lg">
              <span className="text-lg">⏱️</span>
              <div>
                <p className="font-medium text-foreground">Time Limit</p>
                <p className="text-muted-foreground">60 minutes</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-muted/50 p-3 rounded-lg">
              <span className="text-lg">📈</span>
              <div>
                <p className="font-medium text-foreground">Correct Answer</p>
                <p className="text-muted-foreground">Higher weightage next</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-muted/50 p-3 rounded-lg">
              <span className="text-lg">📉</span>
              <div>
                <p className="font-medium text-foreground">Wrong Answer</p>
                <p className="text-muted-foreground">Lower weightage next</p>
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-4">
            Quiz ends when you reach 100 marks OR 60 minutes, whichever comes first
          </p>
        </div>
      </div>
      </div>
    </div>
  );
};

export default LevelSelection;
