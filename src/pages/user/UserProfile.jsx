import { useState, useRef } from "react";
import {
  User,
  Mail,
  Shield,
  Camera,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  Upload,
  X,
  Save,
  Edit3,
  Lock,
} from "lucide-react";
import { useSelector } from "react-redux";

const UserProfile = () => {
  const fileInputRef = useRef(null);

  // Mock user data based on your schema
  const user = useSelector((state) => state.auth.user);

  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [profilePreview, setProfilePreview] = useState(user.profilePicUrl);
  const [profileImage, setProfileImage] = useState(null);

  const [formData, setFormData] = useState({
    fullName: user.fullName,
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [validation, setValidation] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
  });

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

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
      if (!validTypes.includes(file.type)) {
        setErrors({
          ...errors,
          profileImage: "Please select a valid image file (JPEG, PNG, GIF)",
        });
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setErrors({
          ...errors,
          profileImage: "Image size must be less than 5MB",
        });
        return;
      }

      setProfileImage(file);
      setProfilePreview(URL.createObjectURL(file));
      setErrors({ ...errors, profileImage: "" });
    }
  };

  const removeProfileImage = () => {
    setProfileImage(null);
    setProfilePreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });

    if (field === "newPassword") {
      validatePassword(value);
    }

    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Full name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.length < 2) {
      newErrors.fullName = "Full name must be at least 2 characters";
    }

    // Password change validation (only if changing password)
    if (
      formData.newPassword ||
      formData.confirmPassword ||
      formData.currentPassword
    ) {
      if (!formData.currentPassword) {
        newErrors.currentPassword =
          "Current password is required to change password";
      }

      if (
        formData.newPassword &&
        !Object.values(validatePassword(formData.newPassword)).every((v) => v)
      ) {
        newErrors.newPassword = "New password does not meet all requirements";
      }

      if (formData.newPassword !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Update user data
      setUser({
        ...user,
        fullName: formData.fullName,
        profilePicUrl: profilePreview || user.profilePicUrl,
        updatedAt: new Date().toISOString(),
      });

      setIsLoading(false);
      setIsEditing(false);

      // Reset password fields
      setFormData({
        ...formData,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      console.log("Profile updated successfully!");
    }, 1500);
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-foreground">
              Profile Settings
            </h1>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary-hover transition-colors"
            >
              <Edit3 className="w-4 h-4" />
              {isEditing ? "Cancel Editing" : "Edit Profile"}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Profile Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 space-y-6 sticky top-8">
              {/* Profile Picture */}
              <div className="text-center space-y-4">
                <div className="relative inline-block">
                  {profilePreview || user.profilePicUrl ? (
                    <div className="relative">
                      <img
                        src={profilePreview || user.profilePicUrl}
                        alt="Profile"
                        className="w-32 h-32 rounded-full object-cover border-4 border-primary/20 mx-auto"
                      />
                      {isEditing && (
                        <button
                          onClick={removeProfileImage}
                          className="absolute -top-1 -right-1 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center text-xs"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center border-4 border-primary/20 mx-auto">
                      <User className="w-12 h-12 text-muted-foreground" />
                    </div>
                  )}
                </div>

                {isEditing && (
                  <button
                    onClick={triggerFileInput}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors mx-auto"
                  >
                    <Upload className="w-4 h-4" />
                    Change Photo
                  </button>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              {/* User Info */}
              <div className="space-y-4">
                <div className="text-center">
                  <h2 className="text-xl font-bold text-foreground">
                    {user.fullName}
                  </h2>
                  <p className="text-muted-foreground flex items-center justify-center gap-2 mt-1">
                    <Mail className="w-4 h-4" />
                    {user.email}
                  </p>
                </div>

                {/* Verification Status */}
                <div
                  className={`flex items-center gap-2 justify-center px-3 py-2 rounded-lg ${
                    user.isVerified
                      ? "bg-accent/10 text-accent"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {user.isVerified ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <XCircle className="w-4 h-4" />
                  )}
                  <span className="text-sm font-medium">
                    {user.isVerified
                      ? "Verified Account"
                      : "Unverified Account"}
                  </span>
                </div>

                {/* Account Type */}
                <div className="flex items-center gap-2 justify-center text-sm text-muted-foreground">
                  <Shield className="w-4 h-4" />
                  {user.accountType === "google" && "Google Account"}
                  {user.accountType === "local" && "Local Account"}
                  {user.accountType === "both" && "Google + Local"}
                </div>

                {/* Role Badge */}
                <div
                  className={`flex items-center gap-2 justify-center px-3 py-2 rounded-lg ${
                    user.role === "admin"
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Shield className="w-4 h-4" />
                  <span className="text-sm font-medium capitalize">
                    {user.role}
                  </span>
                </div>
              </div>

              {/* Account Stats */}
              <div className="border-t border-border pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Member since</span>
                  <span className="font-medium">
                    {formatDate(user.createdAt)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Last updated</span>
                  <span className="font-medium">
                    {formatDate(user.updatedAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Edit Form */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-lg p-6 space-y-8">
              <form onSubmit={handleSubmit}>
                {/* Personal Information */}
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Personal Information
                  </h3>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="fullName"
                        className="text-sm font-medium leading-none"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) =>
                          handleInputChange("fullName", e.target.value)
                        }
                        disabled={!isEditing}
                        className={`w-full h-11 px-3 py-2 border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent ${
                          errors.fullName
                            ? "border-destructive"
                            : "border-input"
                        } ${!isEditing ? "opacity-50 cursor-not-allowed" : ""}`}
                      />
                      {errors.fullName && (
                        <p className="text-sm text-destructive">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium leading-none"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Mail className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <input
                          id="email"
                          type="email"
                          value={user.email}
                          disabled
                          className="w-full h-11 pl-10 pr-3 py-2 border border-input rounded-lg bg-muted/50 text-muted-foreground cursor-not-allowed opacity-50"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Email address cannot be changed
                      </p>
                    </div>
                  </div>
                </div>

                {/* Password Change Section */}
                {user.accountType !== "google" && (
                  <div className="space-y-6 pt-8 border-t border-border">
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                      <Lock className="w-5 h-5" />
                      Change Password
                    </h3>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label
                          htmlFor="currentPassword"
                          className="text-sm font-medium leading-none"
                        >
                          Current Password
                        </label>
                        <div className="relative">
                          <input
                            id="currentPassword"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={formData.currentPassword}
                            onChange={(e) =>
                              handleInputChange(
                                "currentPassword",
                                e.target.value
                              )
                            }
                            disabled={!isEditing}
                            className={`w-full h-11 px-3 py-2 border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent pr-10 ${
                              errors.currentPassword
                                ? "border-destructive"
                                : "border-input"
                            } ${
                              !isEditing ? "opacity-50 cursor-not-allowed" : ""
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
                        {errors.currentPassword && (
                          <p className="text-sm text-destructive">
                            {errors.currentPassword}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="newPassword"
                          className="text-sm font-medium leading-none"
                        >
                          New Password
                        </label>
                        <div className="relative">
                          <input
                            id="newPassword"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={formData.newPassword}
                            onChange={(e) =>
                              handleInputChange("newPassword", e.target.value)
                            }
                            disabled={!isEditing}
                            className={`w-full h-11 px-3 py-2 border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent pr-10 ${
                              errors.newPassword
                                ? "border-destructive"
                                : "border-input"
                            } ${
                              !isEditing ? "opacity-50 cursor-not-allowed" : ""
                            }`}
                          />
                        </div>
                        {errors.newPassword && (
                          <p className="text-sm text-destructive">
                            {errors.newPassword}
                          </p>
                        )}

                        {/* Password Requirements */}
                        {isEditing && formData.newPassword && (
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
                              <ValidationItem
                                met={validation.number}
                                text="One number"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="confirmPassword"
                          className="text-sm font-medium leading-none"
                        >
                          Confirm New Password
                        </label>
                        <div className="relative">
                          <input
                            id="confirmPassword"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={formData.confirmPassword}
                            onChange={(e) =>
                              handleInputChange(
                                "confirmPassword",
                                e.target.value
                              )
                            }
                            disabled={!isEditing}
                            className={`w-full h-11 px-3 py-2 border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent pr-10 ${
                              errors.confirmPassword
                                ? "border-destructive"
                                : "border-input"
                            } ${
                              !isEditing ? "opacity-50 cursor-not-allowed" : ""
                            }`}
                          />
                        </div>
                        {errors.confirmPassword && (
                          <p className="text-sm text-destructive">
                            {errors.confirmPassword}
                          </p>
                        )}

                        {/* Password Match Indicator */}
                        {formData.confirmPassword && (
                          <div className="flex items-center gap-2">
                            {formData.newPassword ===
                            formData.confirmPassword ? (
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
                  </div>
                )}

                {/* Save Button */}
                {isEditing && (
                  <div className="pt-8 border-t border-border">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg shadow-lg hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                          Saving Changes...
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4" />
                          Save Changes
                        </>
                      )}
                    </button>
                  </div>
                )}
              </form>

              {/* Account Type Specific Notice */}
              {user.accountType === "google" && (
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground text-center">
                    You're signed in with Google. Password management is handled
                    through your Google account.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
