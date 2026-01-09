import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import Loader from "../pages/Loader";

const OpenRouteProtector = () => {
  const { user, isAuthChecked, status } = useSelector((state) => state.auth);
  const { uiLoading } = useSelector((state) => state.ui);

  // 🔄 While auth state is resolving
  if (!isAuthChecked || status === "idle" || uiLoading) {
    return <Loader />;
  }

  // 🔐 Already authenticated → redirect based on role
  if (user) {
    if (user.role === "admin") {
      return <Navigate to="/admin" replace />;
    }

    // default user
    return <Navigate to="/" replace />;
  }

  // ✅ Not logged in → allow access
  return <Outlet />;
};

export default OpenRouteProtector;
