import React, { useEffect } from "react";
import Loader from "./Loader";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const SessionExpired = () => {
  const navigate = useNavigate();

  useEffect(() => {
    toast.error("Session expired. Please login again.");

    // ⭐ Delay navigation so toast can render
    setTimeout(() => {
      navigate("/login", { replace: true });
    }, 400);
  }, [navigate]);

  return <Loader />;
};

export default SessionExpired;
