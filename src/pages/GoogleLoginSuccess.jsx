import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  fetchCurrentUser,
  logoutUser,
} from "../app/features/authFeatures/authThunks";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import Loader from "./Loader";

const GoogleLoginSuccess = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const handleGoogleLogin = async () => {
      try {
        const user = await dispatch(fetchCurrentUser()).unwrap();

        // 🚫 BLOCKED USER CHECK (CORRECT)
        if (user.isBlocked) {
          toast.error("Your account is blocked. Please contact admin.");
          await dispatch(logoutUser());
          return navigate("/unauthorized", { replace: true });
        }

        toast.success("Logged in with Google!");

        // 🔀 ROLE-BASED REDIRECT
        setTimeout(() => {
          if (user.role === "admin") {
            navigate("/admin/", { replace: true });
          } else {
            navigate("/", { replace: true });
          }
        }, 400);
      } catch (error) {
        toast.error(error || "Authentication failed. Please try again.");
        navigate("/login", { replace: true });
      }
    };

    handleGoogleLogin();
  }, [dispatch, navigate]);

  return <Loader />;
};

export default GoogleLoginSuccess;
