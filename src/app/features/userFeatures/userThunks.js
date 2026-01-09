import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../api/axiosInstance";
import { setUiLoading } from "../uiFeatures/uiSlice";
import {logoutUserClearState} from "../../features/authFeatures/authSlice";

// ----------------------------
// Fetch Active Sessions
// GET /api/v1/user/sessions
// ----------------------------
// export const fetchActiveSessions = createAsyncThunk(
//   "user/fetchActiveSessions",
//   async (_, { dispatch, rejectWithValue }) => {
//     try {
//       dispatch(setUiLoading(true));
//       const res = await axiosInstance.get("/user/sessions");
//       return res.data.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data?.message || "Failed to fetch sessions"
//       );
//     } finally {
//       dispatch(setUiLoading(false));
//     }
//   }
// );
export const fetchActiveSessions = createAsyncThunk(
  "user/fetchActiveSessions",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setUiLoading(true));
      const res = await axiosInstance.get("/user/sessions");
      return res.data.data;
    } catch (error) {
      const message = error.response?.data?.message || 
                     error.response?.status === 429 ? 
                     "Too many requests. Please wait a moment." : 
                     "Failed to fetch sessions";
      return rejectWithValue(message);
    } finally {
      dispatch(setUiLoading(false));
    }
  }
);

// ----------------------------
// Revoke Single Session
// DELETE /api/v1/user/sessions/:id
// ----------------------------
export const revokeSession = createAsyncThunk(
  "user/revokeSession",
  async (sessionId, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setUiLoading(true));
      const res = await axiosInstance.delete(
        `/user/sessions/${sessionId}`
      );
      return res.data.data.revokedSessionId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to revoke session"
      );
    } finally {
      dispatch(setUiLoading(false));
    }
  }
);

// ----------------------------
// Logout All Other Sessions
// POST /api/v1/user/logout-all
// ----------------------------
export const logoutAllSessions = createAsyncThunk(
  "user/logoutAllSessions",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setUiLoading(true));
      await axiosInstance.post("/user/logout-all");
      dispatch(logoutUserClearState());
      return true;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to logout all sessions"
      );
    } finally {
      dispatch(setUiLoading(false));
    }
  }
);
