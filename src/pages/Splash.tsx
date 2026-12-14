import { useEffect } from "react";
import { ShoppingCart } from "lucide-react";

interface SplashProps {
  onComplete: () => void;
}

const Splash = ({ onComplete }: SplashProps) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary to-primary/80 safe-area-inset">
      {/* Logo animado */}
      <div className="relative animate-pulse">
        <div className="w-28 h-28 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-sm">
          <ShoppingCart className="w-14 h-14 text-white" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <span className="text-primary font-bold text-xs">AI</span>
        </div>
      </div>

      {/* Nome do app */}
      <h1 className="mt-8 text-4xl font-bold text-white tracking-tight">
        Selfmart
      </h1>
      <p className="mt-2 text-white/80 text-lg">
        Compras inteligentes
      </p>

      {/* Loading indicator */}
      <div className="mt-12 flex gap-2">
        <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
        <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
        <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  );
};

export default Splash;
