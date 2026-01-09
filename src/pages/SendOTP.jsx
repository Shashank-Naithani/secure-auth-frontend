import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Shield, ArrowLeft, Mail } from "lucide-react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { setUiLoading } from "../app/features/uiFeatures/uiSlice";
import { sendOtpForPasswordReset } from "../app/features/authFeatures/authThunks";

const SendOTP = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    dispatch(setUiLoading(true));

    try {
      // ✅ Dispatch API call
      const result = await dispatch(sendOtpForPasswordReset(email));

      if (sendOtpForPasswordReset.fulfilled.match(result)) {
        toast.success("OTP sent successfully! Please check your email.");

        // ✅ Navigate to Verify OTP with purpose flag
        navigate("/reset-password", {
          state: {
            email,
            purpose: "forgotPassword", // used by VerifyOTP to detect flow
          },
        });
      } else {
        toast.error(result.payload || "Failed to send OTP. Please try again.");
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
      dispatch(setUiLoading(false));
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-md w-full space-y-8">
          {/* Back Button */}
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </Link>

          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Shield className="w-4 h-4" />
              Secure Verification
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              Verify Your Email
            </h1>
            <p className="text-muted-foreground">
              Enter your email address to receive a verification code
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-medium leading-none"
              >
                Email Address *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  className={`w-full h-11 pl-10 pr-3 py-2 border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent ${
                    error ? "border-destructive" : "border-input"
                  }`}
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-primary hover:bg-primary-hover text-primary-foreground font-semibold rounded-lg shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                  Sending Code...
                </>
              ) : (
                "Send Verification Code"
              )}
            </button>

            {/* Additional Help */}
            <div className="text-center space-y-4">
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <h4 className="font-semibold text-sm text-foreground">
                  What to expect:
                </h4>
                <ul className="text-xs text-muted-foreground space-y-1 text-left">
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary" />
                    6-digit verification code sent to your email
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary" />
                    Code valid for 10 minutes
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary" />
                    Check your spam folder if you don't see it
                  </li>
                </ul>
              </div>
            </div>

            <p className="text-center text-sm text-muted-foreground">
              Remember your password?{" "}
              <Link
                to="/login"
                className="font-medium text-primary hover:text-primary-hover transition-colors"
              >
                Back to Login
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Right Side - Graphic/Image */}
      <div className="flex-1 bg-linear-to-br from-primary/10 via-accent/5 to-secondary/5 hidden lg:flex items-center justify-center p-12">
        <div className="max-w-lg text-center space-y-8">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary/10 text-primary text-lg font-medium">
            <Mail className="w-6 h-6" />
            Email Verification
          </div>

          <h2 className="text-5xl font-bold tracking-tight">
            Secure Your{" "}
            <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              Account
            </span>
          </h2>

          <p className="text-xl text-muted-foreground leading-relaxed">
            We'll send a one-time verification code to your email address to
            ensure the security of your account and protect your personal
            information.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-8">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm font-medium">Enter Email</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <p className="text-sm font-medium">Get Code</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto">
                <div className="w-6 h-6 rounded-md bg-secondary/20 border-2 border-secondary flex items-center justify-center">
                  <span className="text-xs font-bold text-secondary">✓</span>
                </div>
              </div>
              <p className="text-sm font-medium">Verify</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SendOTP;
