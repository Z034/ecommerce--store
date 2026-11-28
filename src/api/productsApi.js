import api from "./client";

export const fetchProductsRequest = () =>
  api.get("/products").then((res) => res.data);

export const fetchProductRequest = (id) =>
  api.get(`/products/${id}`).then((res) => res.data);

export const createProductRequest = (data) =>
  api.post("/products", data).then((res) => res.data);

export const updateProductRequest = (id, data) =>
  api.put(`/products/${id}`, data).then((res) => res.data);

export const deleteProductRequest = (id) =>
  api.delete(`/products/${id}`).then((res) => res.data);