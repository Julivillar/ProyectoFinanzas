import axios from "axios";

// Puedes mover esta URL a un .env más adelante si quieres
const baseURL = "http://localhost:3000/api";

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para inyectar token si existe
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para errores globales (opcional)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Aquí podrías hacer logout, redirigir, etc.
      console.warn("Token inválido o expirado");
    }
    return Promise.reject(error);
  }
);

export default api;
