import { useState } from "react";
import { Save, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";

interface WeightageConfig {
  minWeightage: number;
  maxWeightage: number;
  increaseOnCorrect: number;
  decreaseOnWrong: number;
  startingWeightage: number;
}

const WeightageMaster = () => {
  const [config, setConfig] = useState<WeightageConfig>({
    minWeightage: 2,
    maxWeightage: 10,
    increaseOnCorrect: 2,
    decreaseOnWrong: 1,
    startingWeightage: 5,
  });
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    // Validate
    if (config.minWeightage >= config.maxWeightage) {
      toast({
        title: "Error",
        description: "Minimum weightage must be less than maximum",
        variant: "destructive",
      });
      return;
    }

    if (config.startingWeightage < config.minWeightage || config.startingWeightage > config.maxWeightage) {
      toast({
        title: "Error",
        description: "Starting weightage must be within min/max range",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);
    // Simulate save
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Saved",
        description: "Weightage configuration updated successfully",
      });
    }, 500);
  };

  return (
    <div className="animate-fade-in max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Weightage Master</h1>
        <p className="text-muted-foreground">Configure adaptive scoring rules</p>
      </div>

      {/* Info Card */}
      <Card className="mb-6 bg-primary/5 border-primary/20">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <p className="font-medium text-foreground mb-1">How Adaptive Weightage Works</p>
              <p>
                Questions start with a base weightage. When users answer correctly, the next question's 
                weightage increases. Wrong answers decrease the weightage. This creates a dynamic 
                scoring system that rewards consistent performance.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Weightage Configuration</CardTitle>
          <CardDescription>Define the scoring rules for quizzes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Min/Max Weightage */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="minWeightage">Minimum Weightage</Label>
              <div className="flex items-center gap-4">
                <Slider
                  value={[config.minWeightage]}
                  onValueChange={([val]) => setConfig({ ...config, minWeightage: val })}
                  min={1}
                  max={5}
                  step={1}
                  className="flex-1"
                />
                <span className="w-12 text-center font-bold text-foreground text-lg">
                  {config.minWeightage}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Lowest possible points per question
              </p>
            </div>

            <div className="space-y-3">
              <Label htmlFor="maxWeightage">Maximum Weightage</Label>
              <div className="flex items-center gap-4">
                <Slider
                  value={[config.maxWeightage]}
                  onValueChange={([val]) => setConfig({ ...config, maxWeightage: val })}
                  min={5}
                  max={20}
                  step={1}
                  className="flex-1"
                />
                <span className="w-12 text-center font-bold text-foreground text-lg">
                  {config.maxWeightage}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Highest possible points per question
              </p>
            </div>
          </div>

          {/* Starting Weightage */}
          <div className="space-y-3">
            <Label>Starting Weightage</Label>
            <div className="flex items-center gap-4">
              <Slider
                value={[config.startingWeightage]}
                onValueChange={([val]) => setConfig({ ...config, startingWeightage: val })}
                min={config.minWeightage}
                max={config.maxWeightage}
                step={1}
                className="flex-1"
              />
              <span className="w-12 text-center font-bold text-foreground text-lg">
                {config.startingWeightage}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Initial points for the first question
            </p>
          </div>

          {/* Increase/Decrease Rules */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-success/5 border-success/20">
              <CardContent className="p-4">
                <Label className="text-success">On Correct Answer</Label>
                <div className="flex items-center gap-4 mt-3">
                  <span className="text-sm text-muted-foreground">Increase by</span>
                  <Input
                    type="number"
                    min={1}
                    max={5}
                    value={config.increaseOnCorrect}
                    onChange={(e) =>
                      setConfig({ ...config, increaseOnCorrect: parseInt(e.target.value) || 1 })
                    }
                    className="w-20 text-center"
                  />
                  <span className="text-sm text-muted-foreground">points</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Next question will be worth more points
                </p>
              </CardContent>
            </Card>

            <Card className="bg-destructive/5 border-destructive/20">
              <CardContent className="p-4">
                <Label className="text-destructive">On Wrong Answer</Label>
                <div className="flex items-center gap-4 mt-3">
                  <span className="text-sm text-muted-foreground">Decrease by</span>
                  <Input
                    type="number"
                    min={1}
                    max={5}
                    value={config.decreaseOnWrong}
                    onChange={(e) =>
                      setConfig({ ...config, decreaseOnWrong: parseInt(e.target.value) || 1 })
                    }
                    className="w-20 text-center"
                  />
                  <span className="text-sm text-muted-foreground">points</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Next question will be worth fewer points
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Preview */}
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <Label className="text-muted-foreground mb-3 block">Preview: Sample Scoring Flow</Label>
              <div className="flex items-center gap-2 flex-wrap">
                <div className="px-3 py-1 rounded-full bg-card border text-sm">
                  Q1: {config.startingWeightage}pts
                </div>
                <span className="text-success">→ ✓</span>
                <div className="px-3 py-1 rounded-full bg-card border text-sm">
                  Q2: {Math.min(config.startingWeightage + config.increaseOnCorrect, config.maxWeightage)}pts
                </div>
                <span className="text-destructive">→ ✗</span>
                <div className="px-3 py-1 rounded-full bg-card border text-sm">
                  Q3: {Math.max(config.startingWeightage + config.increaseOnCorrect - config.decreaseOnWrong, config.minWeightage)}pts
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

export default WeightageMaster;
