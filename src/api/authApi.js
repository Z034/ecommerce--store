import api from "./client";

export const registerRequest = (data) =>
  api.post("/auth/register", data).then((res) => res.data);

export const loginRequest = (data) =>
  api.post("/auth/login", data).then((res) => res.data);