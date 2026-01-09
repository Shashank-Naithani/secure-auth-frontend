import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Shield,
  ArrowLeft,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { setUiLoading } from "../app/features/uiFeatures/uiSlice";
import {
  resetPassword,
  sendOtpForPasswordReset,
} from "../app/features/authFeatures/authThunks";

const ResetPassword = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  // ✅ Get email and purpose from navigation state
  const { email, purpose } = location.state || {};

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [validation, setValidation] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
  });

  // Focus first OTP input on mount
  useEffect(() => {
    if (inputRefs.current[0]) inputRefs.current[0].focus();
  }, []);

  // Timer countdown
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  // ✅ Password validation rules
  const validatePassword = (password) => {
    const validations = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
    };

    setValidation(validations);
    return validations;
  };

  // OTP logic
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1].focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0)
      inputRefs.current[index - 1].focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text");
    const pastedNumbers = pastedData.replace(/\D/g, "").split("").slice(0, 6);
    const newOtp = [...otp];
    pastedNumbers.forEach((num, index) => {
      if (index < 6) newOtp[index] = num;
    });
    setOtp(newOtp);
  };

  // ✅ Resend OTP (real API)
  const handleResendOTP = async () => {
    if (!canResend) return;
    if (!email) {
      toast.error("Missing email. Please go back and try again.");
      return;
    }

    dispatch(setUiLoading(true));

    try {
      setTimeLeft(60);
      setCanResend(false);
      setOtp(["", "", "", "", "", ""]);
      if (inputRefs.current[0]) inputRefs.current[0].focus();

      const result = await dispatch(sendOtpForPasswordReset(email));

      if (sendOtpForPasswordReset.fulfilled.match(result)) {
        toast.success("OTP has been resent to your email!");
      } else {
        toast.error(result.payload || "Failed to resend OTP.");
      }
    } catch {
      toast.error("Something went wrong while resending OTP.");
    } finally {
      dispatch(setUiLoading(false));
    }
  };

  // Password handlers
  const handlePasswordChange = (value) => {
    setFormData({ ...formData, password: value });
    validatePassword(value);
    if (errors.password) setErrors({ ...errors, password: "" });
  };

  const handleConfirmPasswordChange = (value) => {
    setFormData({ ...formData, confirmPassword: value });
    if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: "" });
  };

  // Validation before submit
  const validateForm = () => {
    const newErrors = {};
    const passwordValid = validatePassword(formData.password);
    const otpString = otp.join("");

    if (otpString.length !== 6) newErrors.otp = "Please enter complete OTP.";
    if (!formData.password) newErrors.password = "Password is required.";
    else if (!Object.values(passwordValid).every(Boolean))
      newErrors.password = "Password does not meet all requirements.";
    if (!formData.confirmPassword)
      newErrors.confirmPassword = "Please confirm your password.";
    else if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Submit handler (real API)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const otpString = otp.join("");
    dispatch(setUiLoading(true));
    setIsLoading(true);

    try {
      const result = await dispatch(
        resetPassword({
          email,
          otp: otpString,
          newPassword: formData.password,
        })
      );

      if (resetPassword.fulfilled.match(result)) {
        toast.success("Password reset successfully! Please login again.");
        navigate("/login");
      } else {
        toast.error(result.payload || "Failed to reset password.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
      dispatch(setUiLoading(false));
    }
  };

  const ValidationItem = ({ met, text }) => (
    <div className="flex items-center gap-2">
      {met ? (
        <CheckCircle className="w-4 h-4 text-accent" />
      ) : (
        <XCircle className="w-4 h-4 text-muted-foreground" />
      )}
      <span
        className={`text-sm ${met ? "text-accent" : "text-muted-foreground"}`}
      >
        {text}
      </span>
    </div>
  );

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
              Reset Password
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              Create New Password
            </h1>
            <p className="text-muted-foreground">
              Enter the verification code and your new password
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* OTP Input */}
            <div className="space-y-4">
              <label className="text-sm font-medium leading-none text-center block">
                Verification Code *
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
                    className={`w-12 h-12 text-center text-lg font-semibold border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors ${
                      errors.otp ? "border-destructive" : "border-input"
                    }`}
                  />
                ))}
              </div>
              {errors.otp && (
                <p className="text-sm text-destructive text-center">
                  {errors.otp}
                </p>
              )}

              {/* Resend OTP Timer */}
              <div className="text-center">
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
            </div>

            {/* Password Fields */}
            <div className="space-y-4">
              {/* Password */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium leading-none"
                >
                  New Password *
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    className={`w-full h-11 px-3 py-2 border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent pr-10 ${
                      errors.password ? "border-destructive" : "border-input"
                    }`}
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
                {errors.password && (
                  <p className="text-sm text-destructive">{errors.password}</p>
                )}

                {/* Password Requirements */}
                <div className="bg-muted/30 rounded-lg p-4 space-y-2">
                  <p className="text-sm font-medium text-foreground">
                    Password must contain:
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <ValidationItem
                      met={validation.length}
                      text="At least 8 characters"
                    />
                    <ValidationItem
                      met={validation.uppercase}
                      text="One uppercase letter"
                    />
                    <ValidationItem
                      met={validation.lowercase}
                      text="One lowercase letter"
                    />
                    <ValidationItem met={validation.number} text="One number" />
                  </div>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label
                  htmlFor="confirmPassword"
                  className="text-sm font-medium leading-none"
                >
                  Confirm New Password *
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      handleConfirmPasswordChange(e.target.value)
                    }
                    className={`w-full h-11 px-3 py-2 border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent pr-10 ${
                      errors.confirmPassword
                        ? "border-destructive"
                        : "border-input"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-sm text-destructive">
                    {errors.confirmPassword}
                  </p>
                )}

                {/* Password Match Indicator */}
                {formData.confirmPassword && (
                  <div className="flex items-center gap-2">
                    {formData.password === formData.confirmPassword ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-accent" />
                        <span className="text-sm text-accent">
                          Passwords match
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-destructive" />
                        <span className="text-sm text-destructive">
                          Passwords do not match
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-primary hover:bg-primary-hover text-primary-foreground font-semibold rounded-lg shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                  Resetting Password...
                </>
              ) : (
                "Reset Password"
              )}
            </button>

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
            <Shield className="w-6 h-6" />
            Secure Reset
          </div>

          <h2 className="text-5xl font-bold tracking-tight">
            New Password,{" "}
            <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              Secure Access
            </span>
          </h2>

          <p className="text-xl text-muted-foreground leading-relaxed">
            For your security, we verify your identity with a code before
            allowing you to create a new password.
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
              <p className="text-sm font-medium">New Password</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto">
                <div className="w-6 h-6 rounded-md bg-secondary/20 border-2 border-secondary flex items-center justify-center">
                  <span className="text-xs font-bold text-secondary">✓</span>
                </div>
              </div>
              <p className="text-sm font-medium">Secure Access</p>
            </div>
          </div>

          <div className="pt-8">
            <div className="bg-card border border-border rounded-lg p-6 space-y-3">
              <h4 className="font-semibold text-foreground">Security Steps:</h4>
              <ul className="text-sm text-muted-foreground space-y-2 text-left">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Verify your identity with OTP
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  Create a strong new password
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  Regain secure access to your account
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
