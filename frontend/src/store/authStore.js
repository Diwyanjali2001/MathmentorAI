import { create } from "zustand";
import authService from "../services/authService";

const authStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("user") || "null"),
  token: localStorage.getItem("token"),
  loading: false,
  error: null,

  login: async (data) => {
    set({ loading: true, error: null });
    try {
      const response = await authService.login(data);
      set({
        user: response.user || null,
        token: response.token || localStorage.getItem("token"),
        loading: false,
      });
      return response;
    } catch (error) {
      set({
        loading: false,
        error: error?.response?.data?.message || error?.response?.data || "Login failed",
      });
      throw error;
    }
  },

  register: async (data) => {
    set({ loading: true, error: null });
    try {
      const response = await authService.register(data);
      set({ loading: false });
      return response;
    } catch (error) {
      set({
        loading: false,
        error: error?.response?.data?.message || error?.response?.data || "Registration failed",
      });
      throw error;
    }
  },

  logout: async () => {
    try { await authService.logout(); }
    finally { set({ user: null, token: null, loading: false }); }
  },

  clearError: () => set({ error: null }),
}));

export default authStore;
