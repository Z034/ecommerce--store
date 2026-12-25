import axios from "axios";
import { API_URL } from "./config";

const api = axios.create({ baseURL: API_URL, timeout: 10000 });

export const getErrorMessage = (error) => {
  if (error.code === "ECONNABORTED") {
    return "The server took too long to answer. Please try again.";
  }
  if (!error.response) {
    return "Cannot reach the server. Check that the API is running and the phone is on the same network.";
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

export const fetchProducts = () => api.get("/products").then((res) => res.data);

export default api;