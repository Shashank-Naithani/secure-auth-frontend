import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Shield, ArrowLeft, Clock } from "lucide-react";
import { setUiLoading } from "../app/features/uiFeatures/uiSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  registerUser,
  sendOtpForPasswordReset,
  sendOtpForRegistration,
} from "../app/features/authFeatures/authThunks";

const VerifyOTP = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const userData = location.state; // from Register.jsx

  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const handleOtpChange = (index, value) => {
    // Only allow numbers
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text");
    const pastedNumbers = pastedData.replace(/\D/g, "").split("").slice(0, 6);

    const newOtp = [...otp];
    pastedNumbers.forEach((num, index) => {
      if (index < 6) {
        newOtp[index] = num;
      }
    });

    setOtp(newOtp);

    // Focus the next empty input or last input
    const nextEmptyIndex = pastedNumbers.length < 6 ? pastedNumbers.length : 5;
    if (inputRefs.current[nextEmptyIndex]) {
      inputRefs.current[nextEmptyIndex].focus();
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;

    dispatch(setUiLoading(true));

    try {
      // Reset timer & inputs
      setTimeLeft(60);
      setCanResend(false);
      setOtp(["", "", "", "", "", ""]);

      // Focus first input again
      if (inputRefs.current[0]) {
        inputRefs.current[0].focus();
      }

      let result;

      // ✅ Dynamic API call based on flow purpose
      if (userData?.purpose === "register") {
        result = await dispatch(sendOtpForRegistration(userData.email));
      } else if (userData?.purpose === "forgotPassword") {
        result = await dispatch(sendOtpForPasswordReset(userData.email));
      }

      if (
        (userData?.purpose === "register" &&
          sendOtpForRegistration.fulfilled.match(result)) ||
        (userData?.purpose === "forgotPassword" &&
          sendOtpForPasswordReset.fulfilled.match(result))
      ) {
        toast.success("OTP has been resent to your email!");
      } else {
        toast.error(
          result.payload || "Failed to resend OTP. Please try again."
        );
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      dispatch(setUiLoading(false));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpString = otp.join("");

    if (otpString.length !== 6) {
      toast.error("Please enter the complete 6-digit OTP.");
      return;
    }

    dispatch(setUiLoading(true));

    try {
      if (userData?.purpose === "register") {
        // 🧩 Registration verification
        const data = new FormData();
        data.append("fullName", userData.fullName);
        data.append("email", userData.email);
        data.append("password", userData.password);
        data.append("otp", otpString);
        if (userData.profilePicUrl) {
          data.append("profilePicUrl", userData.profilePicUrl);
        }

        const result = await dispatch(registerUser(data));
        if (registerUser.fulfilled.match(result)) {
          toast.success("Account created successfully!");
          navigate("/");
        } else {
          toast.error(result.payload || "OTP verification failed.");
        }
      } else if (userData?.purpose === "resetPassword") {
        // 🧩 Password Reset Verification
        const result = await dispatch(
          verifyOtpForPasswordReset({ email: userData.email, otp: otpString })
        );

        if (verifyOtpForPasswordReset.fulfilled.match(result)) {
          toast.success("OTP verified! You can now reset your password.");
          navigate("/reset-password", {
            state: { email: userData.email },
          });
        } else {
          toast.error(result.payload || "Invalid or expired OTP.");
        }
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      dispatch(setUiLoading(false));
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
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
              We've sent a 6-digit code to your email
              <br />
              <span className="font-medium text-foreground">
                user@example.com
              </span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* OTP Input Boxes */}
            <div className="space-y-4">
              <label className="text-sm font-medium leading-none text-center block">
                Enter verification code
              </label>

              <div className="flex justify-center gap-3">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={index === 0 ? handlePaste : undefined}
                    className="w-12 h-12 text-center text-lg font-semibold border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
                  />
                ))}
              </div>
            </div>

            {/* Resend OTP Timer */}
            <div className="text-center space-y-4">
              <p className="text-sm text-muted-foreground">
                Didn't receive the code?{" "}
                {canResend ? (
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    className="font-medium text-primary hover:text-primary-hover transition-colors"
                  >
                    Resend OTP
                  </button>
                ) : (
                  <span className="font-medium">
                    Resend in{" "}
                    <span className="inline-flex items-center gap-1 text-foreground">
                      <Clock className="w-4 h-4" />
                      {formatTime(timeLeft)}
                    </span>
                  </span>
                )}
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading || otp.join("").length !== 6}
              className="w-full h-11 bg-primary hover:bg-primary-hover text-primary-foreground font-semibold rounded-lg shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Verifying..." : "Verify Account"}
            </button>

            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Having trouble receiving the code? {""}
                <Link
                  to="/contact"
                  className="text-primary hover:text-primary-hover font-medium transition-colors"
                >
                  Contact support
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Right Side - Graphic/Image */}
      <div className="flex-1 bg-linear-to-br from-primary/10 via-accent/5 to-secondary/5 hidden lg:flex items-center justify-center p-12">
        <div className="max-w-lg text-center space-y-8">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary/10 text-primary text-lg font-medium">
            <Shield className="w-6 h-6" />
            Secure Verification
          </div>

          <h2 className="text-5xl font-bold tracking-tight">
            Almost{" "}
            <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              There!
            </span>
          </h2>

          <p className="text-xl text-muted-foreground leading-relaxed">
            We're verifying your identity to ensure the highest level of
            security for your account and personal information.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-8">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
                <div className="w-6 h-6 rounded-md bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">1</span>
                </div>
              </div>
              <p className="text-sm font-medium">Enter OTP</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto">
                <div className="w-6 h-6 rounded-md bg-accent/20 border-2 border-accent flex items-center justify-center">
                  <span className="text-xs font-bold text-accent">2</span>
                </div>
              </div>
              <p className="text-sm font-medium">Secure Verify</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto">
                <div className="w-6 h-6 rounded-md bg-secondary/20 border-2 border-secondary flex items-center justify-center">
                  <span className="text-xs font-bold text-secondary">3</span>
                </div>
              </div>
              <p className="text-sm font-medium">Access Granted</p>
            </div>
          </div>

          <div className="pt-8">
            <div className="bg-card border border-border rounded-lg p-6 space-y-3">
              <h4 className="font-semibold text-foreground">Why verify?</h4>
              <ul className="text-sm text-muted-foreground space-y-2 text-left">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Protects against unauthorized access
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  Ensures your account security
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  Required for sensitive operations
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
