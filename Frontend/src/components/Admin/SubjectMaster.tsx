import { useState, useEffect } from "react";
import { Plus, Edit2, Power, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

// import { subjects as initialSubjects, Subject } from "@/data/subjects";
import { useToast } from "@/hooks/use-toast";

const SubjectMaster = () => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    icon: "",
    levelId: "",
  });
  const [levels, setLevels] = useState<any[]>([]);
  const { toast } = useToast();

  // Fetch subjects and levels from backend
  useEffect(() => {
    const fetchData = () => {
      fetch('/api/subjects')
        .then(res => res.json())
        .then(data => setSubjects(data));
      fetch('/api/levels')
        .then(res => res.json())
        .then(data => setLevels(data));
    };
    fetchData();
    // Refetch levels every 10 seconds to keep dropdown updated
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const filteredSubjects = subjects.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.description || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenDialog = async (subject?: Subject) => {
    if (subject) {
      setEditingSubject(subject);
      setFormData({
        name: subject.name,
        description: subject.description,
        icon: subject.icon,
        levelId: subject.levelId,
      });
    } else {
      setEditingSubject(null);
      setFormData({ name: "", description: "", icon: "", levelId: "" });
    }
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      toast({
        title: "Error",
        description: "Subject name is required",
        variant: "destructive",
      });
      return;
    }
    try {
      if (editingSubject) {
        // Edit existing subject
        const res = await fetch(`/api/subjects/${editingSubject._id || editingSubject.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error('Failed to update subject');
        toast({ title: "Success", description: "Subject updated successfully" });
      } else {
        // Add new subject
        const res = await fetch('/api/subjects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...formData, isEnabled: true }),
        });
        if (!res.ok) throw new Error('Failed to add subject');
        toast({ title: "Success", description: "Subject added successfully" });
      }
      // Refresh subjects
      const updated = await fetch('/api/subjects').then(res => res.json());
      setSubjects(updated);
      setIsDialogOpen(false);
    } catch (err) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    }
  };

  const handleToggleStatus = async (id: string) => {
    try {
      const subject = subjects.find((s) => (s._id || s.id) === id);
      const res = await fetch(`/api/subjects/${id}/activate`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isEnabled: !subject.isEnabled }),
      });
      if (!res.ok) throw new Error('Failed to update subject status');
      toast({
        title: subject?.isEnabled ? "Disabled" : "Enabled",
        description: `${subject?.name} has been ${subject?.isEnabled ? "disabled" : "enabled"}`,
      });
      // Refresh subjects
      const updated = await fetch('/api/subjects').then(res => res.json());
      setSubjects(updated);
    } catch (err) {
      toast({ title: "Error", description: (err as Error).message, variant: "destructive" });
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Subject Master</h1>
          <p className="text-muted-foreground">Manage quiz subjects and categories</p>
        </div>
        <Button onClick={() => handleOpenDialog()} style={{ background: "var(--gradient-primary)" }}>
          <Plus className="w-4 h-4 mr-2" />
          Add Subject
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search subjects..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Subjects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSubjects.map((subject) => (
          <Card key={subject._id || subject.id} className={`transition-opacity ${!subject.isEnabled ? "opacity-60" : ""}`}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{subject.icon}</span>
                  <div>
                    <CardTitle className="text-lg">{subject.name}</CardTitle>
                    <Badge variant={subject.isEnabled ? "default" : "secondary"} className="mt-1">
                      {subject.isEnabled ? "Active" : "Disabled"}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {subject.description}
              </p>
              <div className="flex items-center justify-between text-sm mb-4">
                <span className="text-muted-foreground">Questions</span>
                <span className="font-medium text-foreground">{subject.questionsCount}</span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div className="flex items-center gap-2">
                  <Switch
                    checked={subject.isEnabled}
                    onCheckedChange={() => handleToggleStatus(subject._id || subject.id)}
                  />
                  <span className="text-sm text-muted-foreground">
                    {subject.isEnabled ? "Enabled" : "Disabled"}
                  </span>
                </div>
                <Button size="sm" variant="ghost" onClick={() => handleOpenDialog(subject)}>
                  <Edit2 className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSubjects.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No subjects found matching your search.
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingSubject ? "Edit Subject" : "Add New Subject"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Subject Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Nutrition"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="level">Level</Label>
              <select
                id="level"
                value={formData.levelId}
                onChange={(e) => setFormData({ ...formData, levelId: e.target.value })}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">Select Level</option>
                {levels.map((level: any) => (
                  <option key={level._id} value={level._id}>
                    {level.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Brief description of the subject"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="icon">Icon (Emoji)</Label>
              <Input
                id="icon"
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                placeholder="e.g., 🥗"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} style={{ background: "var(--gradient-primary)" }}>
              {editingSubject ? "Update" : "Add"} Subject
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SubjectMaster;
