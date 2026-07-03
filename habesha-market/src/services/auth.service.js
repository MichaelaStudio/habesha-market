import { apiPost } from "./api";

export const authService = {
  login: (data) => apiPost("/auth/login", data),

  register: (data) => apiPost("/auth/register", data),

  logout: () => {
    localStorage.removeItem("token");
  },

  getToken: () => localStorage.getItem("token"),

  setToken: (token) => {
    localStorage.setItem("token", token);
  }
};