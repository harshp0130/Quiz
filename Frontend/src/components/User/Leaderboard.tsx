import { useState } from "react";
import { Trophy, Medal, Award, ChevronLeft, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import Logo from "@/components/Logo";

interface LeaderboardProps {
  onBack: () => void;
}

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="w-5 h-5 text-yellow-500" />;
    case 2:
      return <Medal className="w-5 h-5 text-gray-400" />;
    case 3:
      return <Award className="w-5 h-5 text-amber-600" />;
    default:
      return <span className="w-5 h-5 text-center text-sm font-medium text-muted-foreground">{rank}</span>;
  }
};

const getRankBg = (rank: number) => {
  switch (rank) {
    case 1:
      return "bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200";
    case 2:
      return "bg-gradient-to-r from-gray-50 to-slate-50 border-gray-200";
    case 3:
      return "bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200";
    default:
      return "bg-card border-border";
  }
};

const LeaderboardTable = ({ entries }: { entries: LeaderboardEntry[] }) => (
  <div className="space-y-2">
    {entries.map((entry) => (
      <div
        key={entry.id}
        className={`flex items-center justify-between p-4 rounded-xl border transition-all hover:shadow-sm ${getRankBg(entry.rank)}`}
      >
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 flex items-center justify-center">
            {getRankIcon(entry.rank)}
          </div>
          <div>
            <p className="font-semibold text-foreground">{entry.name}</p>
            <p className="text-xs text-muted-foreground">{entry.date}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-muted-foreground">{entry.questionsAttempted} Qs</p>
            <p className="text-xs text-muted-foreground">{entry.timeTaken}</p>
          </div>
          <Badge 
            variant={entry.rank <= 3 ? "default" : "secondary"}
            className={entry.rank === 1 ? "bg-yellow-500 text-yellow-950" : ""}
          >
            {entry.score} pts
          </Badge>
        </div>
      </div>
    ))}
  </div>
);

const Leaderboard = ({ onBack }: LeaderboardProps) => {
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [subjects, setSubjects] = useState<any[]>([]);
  const [overallLeaderboard, setOverallLeaderboard] = useState<any[]>([]);
  const [subjectLeaderboards, setSubjectLeaderboards] = useState<{[key: string]: any[]}>({});
  const [dailyQuizLeaderboard, setDailyQuizLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch('/api/subjects').then(res => res.json()),
      fetch('/api/leaderboard/overall').then(res => res.json()),
      fetch('/api/leaderboard/subject').then(res => res.json()),
      fetch('/api/leaderboard/daily').then(res => res.json()),
    ]).then(([subjectsData, overall, subjectWise, daily]) => {
      setSubjects(subjectsData);
      setOverallLeaderboard(overall);
      setSubjectLeaderboards(subjectWise);
      setDailyQuizLeaderboard(daily);
      setSelectedSubject(subjectsData[0]?._id || subjectsData[0]?.id || "");
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
      {/* Header with Logo */}
      <header className="container mx-auto px-4 py-4">
        <Logo onClick={onBack} />
      </header>

      <div className="p-4 md:p-8 pt-0">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back
        </Button>

        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
            <Trophy className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Health Champions Board
          </h1>
          <p className="text-muted-foreground">
            See how you compare with other health enthusiasts
          </p>
        </div>

        <Tabs defaultValue="overall" className="animate-slide-up">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="overall">Overall</TabsTrigger>
            <TabsTrigger value="subject">By Subject</TabsTrigger>
            <TabsTrigger value="daily">Daily Quiz</TabsTrigger>
          </TabsList>

          <TabsContent value="overall">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" />
                  Top Performers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <LeaderboardTable entries={overallLeaderboard} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="subject">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <CardTitle className="flex items-center gap-2">
                    <Medal className="w-5 h-5 text-primary" />
                    Subject Leaders
                  </CardTitle>
                  <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                    <SelectTrigger className="w-full sm:w-[200px]">
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((subject) => (
                        <SelectItem key={subject._id || subject.id} value={subject._id || subject.id}>
                          <span className="flex items-center gap-2">
                            <span>{subject.icon}</span>
                            <span>{subject.name}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <LeaderboardTable 
                  entries={subjectLeaderboards[selectedSubject] || []} 
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="daily">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    Today's Champions
                  </CardTitle>
                  <Badge variant="outline" className="text-primary border-primary">
                    Resets Daily
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <LeaderboardTable entries={dailyQuizLeaderboard} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      </div>
    </div>
  );
};

export default Leaderboard;
