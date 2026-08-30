import { create } from "zustand";
import userService from "../services/userService";

const userStore = create((set) => ({
  user: null,
  users: [],
  loading: false,
  error: null,

  getMe: async () => {
    set({ loading: true, error: null });

    try {
      const user = await userService.getMe();

      set({
        user,
        loading: false,
      });

      localStorage.setItem("user", JSON.stringify(user));

      return user;
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.message || "Failed to load user",
      });

      throw error;
    }
  },

  updateMe: async (data) => {
    const user = await userService.updateMe(data);

    set({ user });

    localStorage.setItem("user", JSON.stringify(user));

    return user;
  },

  getUsers: async () => {
    set({ loading: true });

    try {
      const users = await userService.getUsers();

      set({
        users,
        loading: false,
      });

      return users;
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.message || "Failed to load users",
      });

      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));

export default userStore;