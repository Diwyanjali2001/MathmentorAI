import { create } from "zustand";
import authService from "../services/authService";

const authStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,

  login: async (data) => {
    set({ loading: true, error: null });

    try {
      const response = await authService.login(data);

      set({
        user: response.user || null,
        token: response.token || null,
        loading: false,
      });

      return response;
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.message || "Login failed",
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
        error: error.response?.data?.message || "Registration failed",
      });

      throw error;
    }
  },

  logout: async () => {
    try {
      await authService.logout();
    } finally {
      set({
        user: null,
        token: null,
      });
    }
  },

  clearError: () => set({ error: null }),
}));

export default authStore;