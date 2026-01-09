import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../api/axiosInstance";

// ✅ SEND OTP FOR REGISTRATION
export const sendOtpForRegistration = createAsyncThunk(
  "auth/sendOtpForRegistration",
  async (email, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/auth/send-otp", {
        email,
        purpose: "register",
      });
      return response.data;
    } catch (error) {
      const msg =
        error?.message || "Failed to send OTP. Try again.";
      return rejectWithValue(msg);
    }
  }
);

// ✅ REGISTER USER (multipart/form-data)
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (formData, { rejectWithValue }) => {
    try {
      // Backend expects multer upload => multipart/form-data
      const config = {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      };

      const response = await axiosInstance.post(
        "/auth/register",
        formData,
        config
      );
      return response.data; // { user, message, etc. }
    } catch (error) {      
      const message =
        error?.message ||
        "Registration failed. Please try again.";
      return rejectWithValue(message);
    }
  }
);

// ✅ LOGIN THUNK
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/auth/login", {
        email,
        password,
      });
      return response.data; // Should include user info
    } catch (error) {
      const errMsg = error?.message || "Login failed. Please try again.";
      return rejectWithValue(errMsg);
    }
  }
);

// ✅ FETCH CURRENT USER (Auto login on page load)
export const fetchCurrentUser = createAsyncThunk(
  "auth/fetchCurrentUser",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get("/auth/current-user");
      return res.data.data; // user object
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message || "Not Authenticated");
    }
  }
);

// ✅ SEND OTP FOR FORGOT PASSWORD
export const sendOtpForPasswordReset = createAsyncThunk(
  "auth/sendOtpForPasswordReset",
  async (email, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/auth/send-otp", {
        email,
        purpose: "forgotPassword",
      });

      return response.data;
    } catch (error) {
      const message =
        error?.message || "Failed to send password reset OTP";
      return rejectWithValue(message);
    }
  }
);

// ✅ RESET PASSWORD
export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ email, otp, newPassword }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/auth/reset-password", {
        email,
        otp,
        newPassword,
      });

      return response.data;
    } catch (error) {
      const message =
        // error.response?.data?.message || "Failed to reset password.";
        error?.message || "Failed to reset password.";
      return rejectWithValue(message);
    }
  }
);

// ---------------------------------------------
// LOGOUT USER
// ---------------------------------------------
export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/auth/logout");

      // Backend response contains:
      // success, message, statusCode, responseCode
      return response.data.message;
    } catch (error) {
      return rejectWithValue(error.message || "Logout failed");
    }
  }
);
