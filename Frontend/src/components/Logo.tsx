import { Heart } from "lucide-react";

interface LogoProps {
  onClick?: () => void;
}

const Logo = ({ onClick }: LogoProps) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
    >
      <Heart className="w-8 h-8 text-primary" />
      <span className="text-xl font-bold text-foreground">Health Quiz</span>
    </button>
  );
};

export default Logo;
