// src/api/axiosInstance.ts
import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:4000", // or your base URL
});

// Add token to headers before every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // or "admin_user" if you store token there
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;