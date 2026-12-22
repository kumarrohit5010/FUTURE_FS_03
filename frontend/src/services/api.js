
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://future-fs-03-du47.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("cozycup_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;
