import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./features/uiFeatures/uiSlice";
import authReducer from "./features/authFeatures/authSlice";
import adminReducer from "./features/adminFeatures/adminSlice";
import userReducer from "./features/userFeatures/userSlice";
// import { injectStore } from "../api/axiosInstance";

const store = configureStore({
  reducer: {
    ui: uiReducer,
    auth: authReducer,
    admin: adminReducer,
    user: userReducer,
  },
});

// injectStore(store);
export default store;
