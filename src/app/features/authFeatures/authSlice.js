import { createSlice } from "@reduxjs/toolkit";
import {
  loginUser,
  registerUser,
  fetchCurrentUser,
  sendOtpForRegistration,
  sendOtpForPasswordReset,
  resetPassword,
  logoutUser,
} from "./authThunks";

const initialState = {
  user: null,
  isAuthenticated: false,
  isAuthChecked: false,
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logoutUserClearState: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.authChecked = true;
      state.status = "idle";
    },
    setIsAuthChecked: (state) => {
      state.isAuthChecked = true;
    },
  },
  extraReducers: (builder) => {
    builder
      // SEND OTP
      .addCase(sendOtpForRegistration.pending, (state) => {
        state.error = null;
        state.status = "pending";
      })
      .addCase(sendOtpForRegistration.fulfilled, (state) => {
        state.otpSent = true;
        state.status = "fulfilled";
      })
      .addCase(sendOtpForRegistration.rejected, (state, action) => {
        state.error = action.payload;
        state.otpSent = false;
        state.status = "rejected";
      })

      // REGISTER USER
      .addCase(registerUser.pending, (state) => {
        state.error = null;
        state.status = "pending";
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload.data;
        state.isAuthenticated = true;
        // state.authChecked = true;
        state.status = "fulfilled";
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.error = action.payload;
        // state.authChecked = true;
        state.status = "rejected";
      })

      // LOGIN USER
      .addCase(loginUser.pending, (state) => {
        state.error = null;
        state.status = "pending";
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload.data;
        state.isAuthenticated = true;
        // state.authChecked = true;
        state.status = "fulfilled";
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.error = action.payload;
        // state.authChecked = true;
        state.status = "rejected";
      })

      // FETCH CURRENT USER
      .addCase(fetchCurrentUser.pending, (state) => {
        state.error = null;
        state.status = "pending";
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        // state.authChecked = true;
        state.status = "fulfilled";
      })
      .addCase(fetchCurrentUser.rejected, (state, action) => {
        state.error = action.payload;
        // state.authChecked = true;
        state.status = "rejected";
      })

      // SEND OTP FOR PASSWORD RESET
      .addCase(sendOtpForPasswordReset.pending, (state) => {
        state.status = "pending";
      })
      .addCase(sendOtpForPasswordReset.fulfilled, (state) => {
        state.status = "fulfilled";
      })
      .addCase(sendOtpForPasswordReset.rejected, (state, action) => {
        state.error = action.payload;
        state.status = "rejected";
      })

      // RESET PASSWORD
      .addCase(resetPassword.pending, (state) => {
        state.error = null;
        state.status = "pending";
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.error = null;
        state.status = "fulfilled";
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.error = action.payload;
        state.status = "rejected";
      })

      // LOGOUT USER
      .addCase(logoutUser.pending, (state) => {
        state.status = "loading";
      })
      .addCase(logoutUser.fulfilled, (state) => {
        // Clear user data
        state.user = null;
        state.isAuthenticated = false;

        // Optional if you store access token in localStorage
        localStorage.removeItem("accessToken");

        state.status = "succeeded";
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.error = action.payload;
        state.status = "failed";
      });
  },
});

export const { logoutUserClearState, setIsAuthChecked } = authSlice.actions;
export default authSlice.reducer;
