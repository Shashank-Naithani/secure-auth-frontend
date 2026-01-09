import { Shield } from "lucide-react";

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center">
      <div className="text-center space-y-8">
        {/* Animated Logo Container */}
        <div className="relative">
          {/* Outer Pulsing Ring */}
          <div className="absolute -inset-4 bg-linear-to-r from-primary/10 to-accent/10 rounded-2xl animate-pulse"></div>

          {/* Main Spinning Container */}
          <div className="relative w-20 h-20 rounded-2xl bg-linear-to-br from-primary to-primary-glow flex items-center justify-center shadow-lg">
            <div className="w-16 h-16 bg-background rounded-xl flex items-center justify-center">
              <Shield className="w-8 h-8 text-primary animate-pulse" />
            </div>
          </div>

          {/* Spinning Border */}
          <div className="absolute -inset-2 border-2 border-transparent border-t-primary border-r-accent rounded-2xl animate-spin"></div>
        </div>

        {/* Loading Content */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-foreground tracking-tight">
            Securing Your Session
          </h3>

          {/* Animated Dots */}
          <div className="flex justify-center items-center space-x-1">
            <div
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: "0ms" }}
            />
            <div
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: "150ms" }}
            />
            <div
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: "300ms" }}
            />
          </div>

          <p className="text-sm text-muted-foreground max-w-xs">
            Just a moment while we prepare your experience
          </p>
        </div>
      </div>
    </div>
  );
};

export default Loader;
