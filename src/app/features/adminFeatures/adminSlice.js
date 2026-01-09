import { createSlice } from "@reduxjs/toolkit";
import { fetchAllUsers, toggleBlockUser } from "./adminThunks";

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    users: [],
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch users
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.users = action.payload;
      })

      // Toggle block
      .addCase(toggleBlockUser.fulfilled, (state, action) => {
        const { userId, isBlocked } = action.payload;
        const user = state.users.find((u) => u._id === userId);
        if (user) user.isBlocked = isBlocked;
      });
  },
});

export default adminSlice.reducer;
