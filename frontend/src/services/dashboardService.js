import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Add JWT Token
API.interceptors.request.use((config) => {

  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ===================
// ADMIN
// ===================

export const getDashboardStats = async () => {
  return await API.get("/dashboard/admin");
};

// ===================
// MANAGER
// ===================

export const getManagerData = async () => {
  return await API.get("/dashboard/manager");
};

// ===================
// INSTRUCTOR
// ===================

export const getInstructorData = async () => {
  return await API.get("/dashboard/instructor");
};

// ===================
// STUDENT
// ===================

export const getStudentData = async () => {
  return await API.get("/dashboard/student");
};

// ===================
// CREATE USER
// ===================

export const createUser = async (data) => {
  return await API.post("/auth/register", data);
};

export default API;