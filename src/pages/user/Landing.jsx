import { Link } from "react-router-dom";
import { Shield, Zap, Lock, CheckCircle } from "lucide-react";
import { useSelector } from "react-redux";

const Landing = () => {
  // Simple user state - replace with your actual auth state
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-accent/5 to-secondary/5 opacity-50" />
        <div className="max-w-7xl relative px-4 py-24 md:py-32 mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Shield className="w-4 h-4" />
              Enterprise-Grade Security
            </div>

            {/* Dynamic Welcome Message */}
            {user ? (
              <div className="space-y-6">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                  Welcome back,{" "}
                  <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
                    {user.name}!
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Great to see you again! Your account is secure and ready to
                  use.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                  Secure Authentication{" "}
                  <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
                    Made Simple
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Experience modern authentication with beautiful design,
                  rock-solid security, and lightning-fast performance. Built for
                  the future.
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              {user ? (
                <Link to="/user-profile">
                  <button className="bg-primary hover:bg-primary-hover text-primary-foreground gap-2 shadow-lg text-lg h-14 px-8 rounded-lg font-medium flex items-center justify-center transition-colors">
                    Go to profile
                    <CheckCircle className="w-5 h-5" />
                  </button>
                </Link>
              ) : (
                <>
                  <Link to="/register">
                    <button className="bg-primary hover:bg-primary-hover text-primary-foreground gap-2 shadow-lg text-lg h-14 px-8 rounded-lg font-medium flex items-center justify-center transition-colors">
                      Get Started Free
                      <CheckCircle className="w-5 h-5" />
                    </button>
                  </Link>
                  <Link to="/login">
                    <button className="border border-border hover:bg-muted text-foreground text-lg h-14 px-8 rounded-lg font-medium transition-colors">
                      Sign In
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 border-t border-border">
        <div className="max-w-7xl px-4 mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold tracking-tight">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built with the latest technologies and best practices for security
              and user experience
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {/* Feature Card 1 */}
            <div className="bg-card text-card-foreground rounded-lg border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-xl bg-linear-to-br from-primary to-primary-glow flex items-center justify-center shadow-lg">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold">Bank-Level Security</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Advanced encryption, 2FA authentication, and continuous
                  security monitoring to keep your data safe.
                </p>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="bg-card text-card-foreground rounded-lg border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-xl bg-linear-to-br from-accent to-accent-hover flex items-center justify-center shadow-lg">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold">Lightning Fast</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Optimized performance with instant page loads and smooth
                  transitions for the best user experience.
                </p>
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="bg-card text-card-foreground rounded-lg border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-xl bg-linear-to-br from-secondary to-secondary-hover flex items-center justify-center shadow-lg">
                  <Lock className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold">Privacy First</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Your data belongs to you. We follow strict privacy policies
                  and never share your information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
