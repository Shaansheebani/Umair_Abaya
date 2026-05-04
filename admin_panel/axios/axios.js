import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

// Create an Axios instance
const api = axios.create({
  baseURL: API_URL,// 👈 set your API base URL
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: Add interceptors
api.interceptors.request.use(
  (config) => {
    // Example: Add auth token automatically
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error:", error);
    return Promise.reject(error);
  }
);

export default api;
