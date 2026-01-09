import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Shield } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, logoutUser } from "../app/features/authFeatures/authThunks"; // ✅ Import thunk
import { setUiLoading } from "../app/features/uiFeatures/uiSlice";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await dispatch(loginUser(formData)).unwrap();

      // if (loginUser.fulfilled.match(result)) {
      if (result.success) {
        toast.success("Login successful!");

        // 🔀 Role-based redirect
        if (result.payload.role === "admin") {
          navigate("/admin/");
        } else {
          navigate("/");
        }
      } else {
        toast.error(result.payload || "Login failed");
      }
    } catch (error) {
      toast.error(error || "Something went wrong. Please try again.");
    }
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   // dispatch(setUiLoading(true));

  //   const result = await dispatch(loginUser(formData));
  //   // const result = await dispatch(loginUser(formData)).unwrap();

  //   // console.log(result);

  //   if (loginUser.fulfilled.match(result)) {
  //     toast.success("Login successful!");

  //     if (result.payload.isBlocked) {
  //       toast.error("Your account is blocked. Please contact admin.");
  //       dispatch(logoutUser());
  //       return;
  //     }

  //     if (result.payload.role === "user") {
  //       navigate("/");
  //     } else {
  //       navigate("/admin/");
  //     }
  //   } else {
  //     toast.error(result.payload);
  //   }

  //   // dispatch(setUiLoading(false));
  // };

  // Whit unwrap thunk approach
  //   const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   try {
  //     // unwrap() returns the actual resolved value from the thunk (payload)
  //     const userData = await dispatch(loginUser(formData)).unwrap();

  //     console.log("✅ Login Successful:", userData);
  //     navigate("/");
  //   } catch (error) {
  //     // unwrap() throws the rejected value if the thunk fails
  //     console.error("❌ Login failed:", error);
  //     alert(error || "Login failed");
  //   }
  // };

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:5000/api/v1/auth/google";
  };

  return (
    // ✅ your entire JSX untouched
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-md w-full space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="hidden lg:block text-3xl font-bold tracking-tight">
              Welcome Back
            </h1>
            <div className="inline-flex lg:hidden items-center gap-3 px-6 py-3 rounded-2xl bg-primary/10 text-primary text-lg font-medium">
              <Shield className="w-6 h-6" />
              SecureAuth
            </div>
            <p className="text-muted-foreground">
              Sign in to continue to your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium leading-none"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="w-full h-11 px-3 py-2 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium leading-none"
                  >
                    Password
                  </label>
                  <Link
                    to="/send-otp"
                    className="text-sm font-medium text-primary hover:text-primary-hover transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    required
                    className="w-full h-11 px-3 py-2 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "pending"}
              className="w-full h-11 bg-primary hover:bg-primary-hover text-primary-foreground font-semibold rounded-lg shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "pending" ? "Signing in..." : "Sign In"}
            </button>

            {/* Rest of your code unchanged */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full h-11 border border-input bg-background hover:bg-muted text-foreground font-semibold rounded-lg transition-colors flex items-center justify-center"
            >
              {/* Google SVG unchanged */}
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Login with Google
            </button>

            <p className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-medium text-primary hover:text-primary-hover transition-colors"
              >
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 bg-linear-to-br from-primary/10 via-accent/5 to-secondary/5 hidden lg:flex items-center justify-center p-12">
        <div className="max-w-lg text-center space-y-8">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary/10 text-primary text-lg font-medium">
            <Shield className="w-6 h-6" />
            Secure Authentication
          </div>

          <h2 className="text-5xl font-bold tracking-tight">
            Welcome to{" "}
            <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              SecureAuth
            </span>
          </h2>

          <p className="text-xl text-muted-foreground leading-relaxed">
            Experience the most secure and user-friendly authentication system.
            Your digital identity is protected with enterprise-grade security.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-8">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm font-medium">Bank-Level Security</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto">
                <Eye className="w-6 h-6 text-accent" />
              </div>
              <p className="text-sm font-medium">Privacy First</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto">
                <EyeOff className="w-6 h-6 text-secondary" />
              </div>
              <p className="text-sm font-medium">Encrypted Data</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
