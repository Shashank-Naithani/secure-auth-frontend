import { createSlice } from "@reduxjs/toolkit";

// Initial state
const initialState = {
  uiLoading: false,

  // Loding with axios interceptors
  // uiLoadingActiveRequests: 0,
};

// Slice
const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setUiLoading: (state, action) => {
      state.uiLoading = action.payload;
    },

    // Loading with axios interceptors
    // startUiLoading(state) {
    //   state.uiLoadingActiveRequests += 1;
    //   state.uiLoading = true;
    // },
    // endUiLoading(state) {
    //   state.uiLoadingActiveRequests = Math.max(0, state.activeRequests - 1);
    //   state.uiLoading = state.activeRequests > 0;
    // },
  },
});

export const {
  setUiLoading,
  // startUiLoading,
  // endUiLoading
} = uiSlice.actions;
export default uiSlice.reducer;
