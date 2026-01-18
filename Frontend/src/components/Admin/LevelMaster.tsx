import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { levels as initialLevels } from "@/data/subjects";
import { useToast } from "@/hooks/use-toast";

interface Level {
  _id: string;
  name: string;
  description: string;
  passingScore: number;
  icon: string;
  color: string;
  order: number;
}

const LevelMaster = () => {
  const [levels, setLevels] = useState<Level[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingLevel, setEditingLevel] = useState<Level | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    passingScore: 50,
    icon: "",
  });
  // Hardcoded admin user id (replace with real id later)
  const adminUserId = "64a7f8e2c2b9a2d1e8f12345";

  const { toast } = useToast();

  // 🔄 Load levels from API
  useEffect(() => {
    fetch("/api/levels")
      .then((res) => res.json())
      .then(setLevels)
      .catch(() => {});
  }, []);

  const getLevelColor = (color: string) => {
    switch (color) {
      case "success":
        return "bg-success/10 text-success border-success/30";
      case "warning":
        return "bg-warning/10 text-warning border-warning/30";
      case "destructive":
        return "bg-destructive/10 text-destructive border-destructive/30";
      default:
        return "bg-primary/10 text-primary border-primary/30";
    }
  };

  const handleOpenDialog = (level?: Level) => {
    if (level) {
      setEditingLevel(level);
      setFormData({
        name: level.name || "",
        description: level.description || "",
        passingScore: level.passingScore || 50,
        icon: level.icon || "",
      });
    } else {
      setEditingLevel(null);
      setFormData({ name: "", description: "", passingScore: 50, icon: "" });
    }
    setIsDialogOpen(true);
  };

  // ✅ Add / Update Level
  const handleSaveAsync = async () => {
    if (!formData.name.trim()) {
      toast({
        title: "Error",
        description: "Level name is required",
        variant: "destructive",
      });
      return;
    }

    if (formData.passingScore < 0 || formData.passingScore > 100) {
      toast({
        title: "Error",
        description: "Passing score must be between 0 and 100",
        variant: "destructive",
      });
      return;
    }

    try {
      let body;
      if (editingLevel) {
        // Only send required fields for update
        body = JSON.stringify({
          name: formData.name,
          description: formData.description,
          passingScore: formData.passingScore,
          icon: formData.icon,
          order: editingLevel.order ?? 1,
          createdBy: adminUserId,
        });
      } else {
        // Auto-increment order based on current levels
        const maxOrder = levels.length > 0 ? Math.max(...levels.map(l => l.order ?? 0)) : 0;
        body = JSON.stringify({
          name: formData.name,
          description: formData.description,
          passingScore: formData.passingScore,
          icon: formData.icon,
          order: maxOrder + 1,
          createdBy: adminUserId,
        });
      }
      const res = await fetch(
        editingLevel ? `/api/levels/${editingLevel._id}` : "/api/levels",
        {
          method: editingLevel ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body,
        }
      );

      if (!res.ok) throw new Error("Failed to save level");

      toast({
        title: "Success",
        description: editingLevel
          ? "Level updated successfully"
          : "Level added successfully",
      });

      const updated = await fetch("/api/levels").then((r) => r.json());
      setLevels(updated);
      setIsDialogOpen(false);
    } catch (err) {
      toast({
        title: "Error",
        description: (err as Error).message,
        variant: "destructive",
      });
    }
  };

  // 🗑 Delete Level
  const handleDeleteAsync = async (id: string) => {
    try {
      const res = await fetch(`/api/levels/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete level");

      toast({ title: "Deleted", description: "Level removed successfully" });

      const updated = await fetch("/api/levels").then((r) => r.json());
      setLevels(updated);
    } catch (err) {
      toast({
        title: "Error",
        description: (err as Error).message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Level Master</h1>
          <p className="text-muted-foreground">
            Define difficulty levels and passing scores
          </p>
        </div>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="w-4 h-4 mr-2" />
          Add Level
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {levels.map((level) => (
          <Card
            key={level._id}
            className="border-2 border-green-200 rounded-xl shadow-sm p-6 flex flex-col items-center justify-between bg-green-50"
          >
            <div className="flex flex-col items-center w-full">
              <div className="text-5xl mb-2">{level.icon || '🎯'}</div>
              <CardTitle className="text-2xl font-bold mb-1 text-green-700">{level.name}</CardTitle>
              <p className="text-base text-gray-700 mb-2 text-center">{level.description}</p>
              <div className="flex flex-col items-center justify-center w-full mb-4">
                <div className="bg-white rounded-lg px-6 py-2 mb-2 shadow border border-gray-200">
                  <span className="block text-gray-500 text-sm mb-1">Passing Score</span>
                  <span className="block text-3xl font-bold text-green-700">{level.passingScore}%</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-2 w-full mt-2">
              <Button
                size="sm"
                className="bg-white border border-green-400 text-green-700 hover:bg-green-100 flex items-center gap-1 px-4"
                onClick={() => handleOpenDialog(level)}
              >
                <Edit2 className="w-4 h-4 mr-1" />
                Edit
              </Button>
              <Button
                size="sm"
                className="bg-white border border-red-400 text-red-700 hover:bg-red-100 flex items-center gap-1 px-4"
                onClick={() => handleDeleteAsync(level._id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingLevel ? "Edit Level" : "Add Level"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <Input
              placeholder="Level Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <Input
              placeholder="Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
            <Input
              type="number"
              min={0}
              max={100}
              value={formData.passingScore}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  passingScore: Number(e.target.value),
                })
              }
            />
            <Input
              placeholder="Icon (emoji)"
              value={formData.icon}
              onChange={(e) =>
                setFormData({ ...formData, icon: e.target.value })
              }
            />
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveAsync}>
              {editingLevel ? "Update" : "Add"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default LevelMaster;
