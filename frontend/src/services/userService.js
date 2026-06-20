import api from "./api";

export const getProfile = () => api.get("/users/profile");

export const getUsers = () => api.get("/users");