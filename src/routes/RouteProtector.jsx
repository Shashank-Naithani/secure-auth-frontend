// import React from "react";
// import { Navigate, Outlet } from "react-router-dom";
// import { useSelector } from "react-redux";
// import Loader from "../pages/Loader";

// const RouteProtector = ({
//   allowedRoles = "any",
//   requireVerified = true,
//   blockIfUserBlocked = true,
// }) => {
//   const { user } = useSelector((state) => state.auth);
//   const { status } = useSelector((state) => state.auth);
//   const { isAuthChecked } = useSelector((state) => state.auth);
//   const { uiLoading } = useSelector((state) => state.ui);

//   // 🔥 IMPORTANT: While fetching user → block UI
//   if (!isAuthChecked || status === "idle" || uiLoading) {
//     return <Loader />;
//   }

//   // ❌ Not authenticated (ONLY after loading finished)
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   // ❌ Blocked User
//   if (blockIfUserBlocked && user.isBlocked) {
//     return <Navigate to="/account-blocked" replace />;
//   }

//   // ❌ Email not verified
//   if (requireVerified && !user.isVerified) {
//     return <Navigate to="/verify-email" replace />;
//   }

//   // ❌ Role mismatch
//   if (allowedRoles !== "any") {
//     const rolesArray = Array.isArray(allowedRoles)
//       ? allowedRoles
//       : [allowedRoles];

//     if (!rolesArray.includes(user.role)) {
//       return <Navigate to="/unauthorized" replace />;
//     }
//   }

//   // ✅ All conditions satisfied → allow route
//   return <Outlet />;
// };

// export default RouteProtector;

import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import Loader from "../pages/Loader";

const RouteProtector = ({
  allowedRoles = "any",
  requireVerified = true,
  blockIfUserBlocked = true,
}) => {
  const { user, status, isAuthChecked } = useSelector((state) => state.auth);
  const { uiLoading } = useSelector((state) => state.ui);
  const location = useLocation();

  // 🔥 Block UI while auth is being resolved
  if (!isAuthChecked || status === "idle" || uiLoading) {
    return <Loader />;
  }

  // ❌ Not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 🔐 ADMIN GLOBAL REDIRECT RULE
  // Admin should NEVER access user routes
  if (user.role === "admin" && !location.pathname.startsWith("/admin")) {
    return <Navigate to="/admin/" replace />;
  }

  // ❌ Blocked user
  if (blockIfUserBlocked && user.isBlocked) {
    return <Navigate to="/account-blocked" replace />;
  }

  // ❌ Email not verified
  if (requireVerified && !user.isVerified) {
    return <Navigate to="/verify-email" replace />;
  }

  // ❌ Role mismatch
  if (allowedRoles !== "any") {
    const rolesArray = Array.isArray(allowedRoles)
      ? allowedRoles
      : [allowedRoles];

    if (!rolesArray.includes(user.role)) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // ✅ Access allowed
  return <Outlet />;
};

export default RouteProtector;
