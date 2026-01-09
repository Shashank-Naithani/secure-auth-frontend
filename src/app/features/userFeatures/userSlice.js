import { createSlice } from "@reduxjs/toolkit";
import {
  fetchActiveSessions,
  revokeSession,
  logoutAllSessions,
} from "./userThunks";

const initialState = {
  sessions: {
    totalSessions: 0,
    currentSession: null,
    otherSessions: [],
  },
  sessionsStatus: "idle",
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearUserState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Fetch Sessions
      .addCase(fetchActiveSessions.pending, (state) => {
        state.sessionsStatus = "pending";
      })
      .addCase(fetchActiveSessions.fulfilled, (state, action) => {
        state.sessions = action.payload;
        state.error = null;
        state.sessionsStatus = "fulfilled";
      })
      .addCase(fetchActiveSessions.rejected, (state, action) => {
        state.error = action.payload;
        state.sessionsStatus = "rejected";
      })

      // Revoke Session
      .addCase(revokeSession.fulfilled, (state, action) => {
        state.sessions.otherSessions =
          state.sessions.otherSessions.filter(
            (s) => s.id !== action.payload
          );
        state.sessions.totalSessions -= 1;
      })

      // Logout All Others
      .addCase(logoutAllSessions.fulfilled, (state) => {
        state.sessions.otherSessions = [];
        state.sessions.totalSessions = state.sessions.currentSession ? 1 : 0;
      });
  },
});

export const { clearUserState } = userSlice.actions;
export default userSlice.reducer;
