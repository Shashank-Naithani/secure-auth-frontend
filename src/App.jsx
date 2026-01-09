import React, { useEffect } from "react";
import "./App.css";
import AppRoutes from "./routes/AppRoutes";
import Loader from "./pages/Loader";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser } from "./app/features/authFeatures/authThunks";
import { setUiLoading } from "./app/features/uiFeatures/uiSlice";
import { setIsAuthChecked } from "./app/features/authFeatures/authSlice";

const App = () => {
  const dispatch = useDispatch();

  const { uiLoading } = useSelector((state) => state.ui);
  const authStatus = useSelector((state) => state.auth.status);

  // Auto-login logic
  useEffect(() => {
    const authCheck = async () => {
      if (authStatus === "idle") {
        dispatch(setUiLoading(true));

        try {
          await dispatch(fetchCurrentUser()).unwrap();
        } catch (err) {
          // user not authenticated, that’s fine
        }

        dispatch(setIsAuthChecked(true)); // ✅ AFTER fetch completes
        dispatch(setUiLoading(false));
      }
    };

    authCheck();
  }, [authStatus]);

  // Show loader while fetching user
  if (authStatus === "idle") {
    return <Loader />;
  }

  if (uiLoading) return <Loader />;

  // Render app
  return <AppRoutes />;
};

export default App;
