import React from "react";
import { Route, Routes } from "react-router-dom";
import AuthLayout from "../layout/AuthLayout";
import Landing from "../pages/user/Landing";
import Login from "../pages/Login";
import Register from "../pages/Register";
import VerifyOTP from "../pages/VerifyOTP";
import SendOTP from "../pages/SendOTP";
import ResetPassword from "../pages/ResetPassword";
import GoogleLoginSuccess from "../pages/GoogleLoginSuccess";
import SessionExpired from "../pages/SessionExpired";
import UserProfile from "../pages/user/UserProfile";
import RouteProtector from "./RouteProtector";
import AdminLayout from "../layout/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import OpenRouteProtector from "./OpenRouteProtector";
import UserManagement from "../pages/admin/UserManagement";
import SessionManagement from "../pages/user/SessionManagement";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<OpenRouteProtector />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/send-otp" element={<SendOTP />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/session-expired" element={<SessionExpired />} />
        <Route path="/google-login-success" element={<GoogleLoginSuccess />} />
      </Route>
      <Route element={<AuthLayout />}>
        <Route path="/" element={<Landing />} />
      </Route>

      {/* Protected Routes */}
      <Route element={<RouteProtector />}>
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/sessions" element={<SessionManagement />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<RouteProtector allowedRoles="admin" />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UserManagement />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
