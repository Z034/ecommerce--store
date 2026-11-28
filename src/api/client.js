import axios from "axios";

const TOKEN_KEY = "starry-token";

export const getToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setToken = (token) => {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // storage blocked: the user simply has to log in again after a refresh
  }
};

export const clearToken = () => {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore
  }
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


let unauthorizedHandler = null;

export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || "";
    const isAuthCall =
      url.includes("/auth/login") || url.includes("/auth/register");

    if (status === 401 && !isAuthCall && getToken() && unauthorizedHandler) {
      unauthorizedHandler();
    }
    return Promise.reject(error);
  }
);


export const getErrorMessage = (error) => {
  if (error.code === "ECONNABORTED") {
    return "The server took too long to answer. Please try again.";
  }
  if (!error.response) {
    return "Cannot reach the server. Check that the API is running.";
  }
  const { status, data } = error.response;
  if (status === 429) {
    return data?.message || "Too many requests. Please wait a few minutes.";
  }
  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    return data.errors.join(", ");
  }
  return data?.message || "Something went wrong";
};

export default api;