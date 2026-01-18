import { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  BookOpen, 
  Layers, 
  HelpCircle, 
  Settings2, 
  Zap,
  ChevronLeft,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import SubjectMaster from "./SubjectMaster";
import LevelMaster from "./LevelMaster";
import QuestionMaster from "./QuestionMaster";
import WeightageMaster from "./WeightageMaster";
import DailyQuizMaster from "./DailyQuizMaster";

interface AdminDashboardProps {
  onBack: () => void;
}

type AdminScreen = "dashboard" | "subjects" | "levels" | "questions" | "weightage" | "daily-quiz";

const menuItems = [
  { id: "dashboard" as AdminScreen, label: "Dashboard", icon: LayoutDashboard },
  { id: "subjects" as AdminScreen, label: "Subject Master", icon: BookOpen },
  { id: "levels" as AdminScreen, label: "Level Master", icon: Layers },
  { id: "questions" as AdminScreen, label: "Question Master", icon: HelpCircle },
  { id: "weightage" as AdminScreen, label: "Weightage Master", icon: Settings2 },
  { id: "daily-quiz" as AdminScreen, label: "Daily Quiz Master", icon: Zap },
];

const AdminDashboard = ({ onBack }: AdminDashboardProps) => {
  const [activeScreen, setActiveScreen] = useState<AdminScreen>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeScreen) {
      case "subjects":
        return <SubjectMaster />;
      case "levels":
        return <LevelMaster />;
      case "questions":
        return <QuestionMaster />;
      case "weightage":
        return <WeightageMaster />;
      case "daily-quiz":
        return <DailyQuizMaster />;
      default:
        return <DashboardOverview onNavigate={setActiveScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-border bg-card">
        <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)}>
          <Menu className="w-5 h-5" />
        </Button>
        <h1 className="font-bold text-foreground">Admin Panel</h1>
        <Button variant="ghost" size="sm" onClick={onBack}>
          Exit
        </Button>
      </div>

      <div className="flex">
        {/* Sidebar Overlay for Mobile */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={cn(
          "fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-card border-r border-border flex flex-col transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}>
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Settings2 className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">Admin Panel</span>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveScreen(item.id);
                  setSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  activeScreen === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-border">
            <Button
              variant="outline"
              onClick={onBack}
              className="w-full"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Exit Admin
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen lg:ml-0">
          <div className="p-4 md:p-6 lg:p-8">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

// Dashboard Overview Component

const DashboardOverview = ({ onNavigate }: { onNavigate: (screen: AdminScreen) => void }) => {
  const [stats, setStats] = useState([
    { label: "Total Subjects", value: "-", icon: BookOpen, color: "bg-primary/10 text-primary" },
    { label: "Total Questions", value: "-", icon: HelpCircle, color: "bg-success/10 text-success" },
    { label: "Active Levels", value: "-", icon: Layers, color: "bg-warning/10 text-warning" },
    { label: "Daily Quizzes", value: "-", icon: Zap, color: "bg-secondary text-secondary-foreground" },
  ]);

  useEffect(() => {
    Promise.all([
      fetch("/api/subjects").then((res) => res.json()),
      fetch("/api/questions").then((res) => res.json()),
      fetch("/api/levels").then((res) => res.json()),
      fetch("/api/dailyquiz").then((res) => res.json()),
    ]).then(([subjects, questions, levels, dailyQuizzes]) => {
      setStats([
        { label: "Total Subjects", value: subjects.length, icon: BookOpen, color: "bg-primary/10 text-primary" },
        { label: "Total Questions", value: questions.length, icon: HelpCircle, color: "bg-success/10 text-success" },
        { label: "Active Levels", value: levels.length, icon: Layers, color: "bg-warning/10 text-warning" },
        { label: "Daily Quizzes", value: dailyQuizzes.length, icon: Zap, color: "bg-secondary text-secondary-foreground" },
      ]);
    });
  }, []);

  const quickActions = [
    { label: "Manage Subjects", screen: "subjects" as AdminScreen, icon: BookOpen },
    { label: "Manage Levels", screen: "levels" as AdminScreen, icon: Layers },
    { label: "Add Questions", screen: "questions" as AdminScreen, icon: HelpCircle },
    { label: "Configure Weightage", screen: "weightage" as AdminScreen, icon: Settings2 },
  ];

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          Manage your Health Quiz system settings and content
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl border border-border p-4">
            <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={() => onNavigate(action.screen)}
              className="bg-card rounded-xl border border-border p-4 text-left hover:border-primary hover:shadow-md transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
                <action.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                {action.label}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* System Info */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">System Information</h2>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Quiz Time Limit</span>
            <span className="font-medium text-foreground">60 minutes</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Max Score</span>
            <span className="font-medium text-foreground">100 points</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Weightage Range</span>
            <span className="font-medium text-foreground">2 - 10 points</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Daily Quiz Questions</span>
            <span className="font-medium text-foreground">10 questions</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
