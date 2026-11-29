import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5001/api";

/**
 * Shared Axios instance
 */
const api = axios.create({
  baseURL: API_BASE_URL,

  timeout: 10000,

  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * This is to add JWT token automatically
 * before every API request
 */
api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  },
);

/**
 * Handle API response errors
 */
api.interceptors.response.use(
  (response) => response,

  (error) => {
    /**
     * If backend says the user
     * is no longer authenticated
     */
    if (error.response?.status === 401) {
      localStorage.removeItem("token");

      localStorage.removeItem("user");

      localStorage.removeItem("refreshToken");

      sessionStorage.removeItem("token");

      sessionStorage.removeItem("user");

      sessionStorage.removeItem("refreshToken");

      /**
       * AQMS login page
       * currently uses "/"
       */
      if (window.location.pathname !== "/") {
        window.location.href = "/";
      }
    }

    return Promise.reject(error);
  },
);

export default api;
