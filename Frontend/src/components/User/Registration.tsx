import { useState } from "react";
import { User, ArrowRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Logo from "@/components/Logo";

interface RegistrationProps {
  onComplete: (userData: { name: string }) => void;
  onGoHome: () => void;
}

const Registration = ({ onComplete, onGoHome }: RegistrationProps) => {
  const [name, setName] = useState("");
  const [error, setError] = useState<string>("");

  const validateForm = () => {
    if (!name.trim()) {
      setError("Please enter your name");
      return false;
    } else if (name.trim().length < 2) {
      setError("Name must be at least 2 characters");
      return false;
    } else if (name.trim().length > 50) {
      setError("Name must be less than 50 characters");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onComplete({ name: name.trim() });
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
      {/* Header with Logo */}
      <header className="container mx-auto px-4 py-4">
        <Logo onClick={onGoHome} />
      </header>

      <div className="flex items-center justify-center p-4 pb-8">
        <div className="w-full max-w-md animate-slide-up">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Health Quiz Challenge
            </h1>
            <p className="text-muted-foreground">
              Test your health knowledge and learn something new!
            </p>
          </div>

          <Card className="shadow-xl border-0 bg-card/80 backdrop-blur-md">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-xl">Get Started</CardTitle>
              <CardDescription>
                Enter your name to begin the quiz
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground font-medium">
                    Your Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-11 h-12 bg-background border-border focus:border-primary focus:ring-primary"
                      maxLength={50}
                    />
                  </div>
                  {error && (
                    <p className="text-sm text-destructive">{error}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base font-semibold group"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  Continue
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-muted-foreground mt-6">
            By continuing, you agree to participate in the health quiz challenge
          </p>
        </div>
      </div>
    </div>
  );
};

export default Registration;
