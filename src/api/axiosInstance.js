import axios from "axios";
import { setUiLoading } from "../app/features/uiFeatures/uiSlice";
import { toast } from "react-toastify";
// import {
//   startUiLoading,
//   endUiLoading,
// } from "../app/features/uiFeatures/uiSlice";

const API_BASE = "http://localhost:5000/api/v1";
// const API_BASE = import.meta.env.VITE_API_URL;

// ui loding setup
// let reduxStore = null;
// export const injectStore = (store) => {
//   reduxStore = store;
// };

// ------------------------------------------------
// Axios Instance
// ------------------------------------------------
const axiosInstance = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

// --------------------------------------------------------------
// REQUEST INTERCEPTOR → Start global loader
// --------------------------------------------------------------
// axiosInstance.interceptors.request.use(
//   (config) => {
//     if (reduxStore) reduxStore.dispatch(startUiLoading());
//     return config;
//   },
//   (error) => {
//     if (reduxStore) reduxStore.dispatch(endUiLoading());
//     return Promise.reject(error);
//   }
// );

// --------------------------------------------------------------
// RESPONSE INTERCEPTOR → End loader
// --------------------------------------------------------------
// axiosInstance.interceptors.response.use(
//   (response) => {
//     if (reduxStore) reduxStore.dispatch(endUiLoading());
//     return response;
//   },
//   (error) => {
//     if (reduxStore) reduxStore.dispatch(endUiLoading());
//     return Promise.reject(error);
//   }
// );

// ------------------------------------------------
// Access Token Helper (Optional if stored locally jwt)
// ------------------------------------------------
const getLocalAccessToken = () => {
  try {
    return localStorage.getItem("accessToken") || null;
  } catch {
    return null;
  }
};

axiosInstance.interceptors.request.use((config) => {
  const token = getLocalAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// =====================================================
// Refresh Token Queue
// =====================================================
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((p) => {
    if (error) p.reject(error);
    else p.resolve(token);
  });
  failedQueue = [];
};

// =====================================================
// GLOBAL RESPONSE INTERCEPTOR
// =====================================================
axiosInstance.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;
    const response = error?.response;

    if (!response) {
      return Promise.reject({
        message: "No response from server",
        responseCode: "NETWORK_ERROR",
      });
    }

    const { status, data } = response;
    const backendCode = data?.responseCode;
    const backendMessage = data?.message;

    // ---------------------------------------------------------
    // 1️⃣ REFRESH TOKEN FAILURE CASES → FORCE LOGOUT
    // ---------------------------------------------------------
    const refreshTokenFailures = [
      "REFRESH_TOKEN_EXPIRED",
      "REFRESH_TOKEN_INVALID",
      "REFRESH_TOKEN_MISSING",
      "REFRESH_TOKEN_ERROR",
      "SUSPICIOUS_TOKEN",
    ];

    if (status === 401 && refreshTokenFailures.includes(backendCode)) {
      localStorage.removeItem("accessToken");

      try {
        // Call backend logout API directly (no redux, no circular imports)
        await axiosInstance.post("/auth/logout");
      } catch (logoutErr) {
        // ignore logout errors (token may already be invalid)
      }

      window.location.href = "/session-expired";

      return Promise.reject({
        message: backendMessage || "Session expired",
        responseCode: backendCode,
      });
    }

    // ---------------------------------------------------------
    // 2️⃣ ACCESS TOKEN ERRORS → TRY REFRESH (ALL OF THEM)
    // ---------------------------------------------------------
    const accessTokenErrors = [
      "ACCESS_TOKEN_EXPIRED",
      "ACCESS_TOKEN_INVALID",
      "ACCESS_TOKEN_MISSING",
      "ACCESS_TOKEN_ERROR",
    ];

    if (
      status === 401 &&
      accessTokenErrors.includes(backendCode) &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token) => {
              if (token)
                originalRequest.headers.Authorization = `Bearer ${token}`;
              resolve(axiosInstance(originalRequest));
            },
            reject,
          });
        });
      }

      isRefreshing = true;

      try {
        const refreshResponse = await axiosInstance.post(
          `${API_BASE}/auth/refresh`,
          {},
          { withCredentials: true }
        );

        const newAccessToken = refreshResponse?.data?.data?.accessToken || null;

        if (newAccessToken) {
          localStorage.setItem("accessToken", newAccessToken);
        }

        processQueue(null, newAccessToken);
        isRefreshing = false;

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return axiosInstance(originalRequest);
      } catch (refreshErr) {
        processQueue(refreshErr, null);
        isRefreshing = false;
        return Promise.reject(refreshErr);
      }
    }

    // ---------------------------------------------------------
    // 3️⃣ NORMAL ERROR PASS THROUGH
    // ---------------------------------------------------------
    return Promise.reject({
      message: backendMessage || "Something went wrong",
      responseCode: backendCode || "UNKNOWN_ERROR",
      statusCode: status,
    });
  }
);

export default axiosInstance;
