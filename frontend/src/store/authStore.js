import { create } from "zustand";
import authService from "../services/authService";

// =========================================================
// GET STORED USER
// =========================================================

const getStoredUser = () => {
  try {
    const user = localStorage.getItem("user");

    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Failed to read stored user:", error);

    localStorage.removeItem("user");

    return null;
  }
};

// =========================================================
// AUTH STORE
// =========================================================

const authStore = create((set) => ({

  // =========================================================
  // AUTH STATE
  // =========================================================

  user: getStoredUser(),

  token: localStorage.getItem("token") || null,

  loading: false,

  error: null,

  resetEmail: localStorage.getItem("resetEmail") || null,

  // =========================================================
  // LOGIN
  // =========================================================

  login: async (data) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const response = await authService.login(data);

      // Create user object from backend response
      const user = {
        id: response?.userId,
        userId: response?.userId,
        email: response?.email,
        role: response?.role,
      };

      // Save user again to make sure it exists
      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      localStorage.setItem(
        "token",
        response?.token || ""
      );

      set({
        user: user,
        token: response?.token || null,
        loading: false,
        error: null,
      });

      return response;

    } catch (error) {

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Login failed";

      set({
        loading: false,
        error: message,
      });

      throw error;
    }
  },

  // =========================================================
  // REGISTER
  // =========================================================

  register: async (data) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const response =
        await authService.register(data);

      set({
        loading: false,
        error: null,
      });

      return response;

    } catch (error) {

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Registration failed";

      set({
        loading: false,
        error: message,
      });

      throw error;
    }
  },

  // =========================================================
  // VERIFY REGISTRATION OTP
  // =========================================================

  verifyOTP: async (data) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const response =
        await authService.verifyOTP(data);

      set({
        loading: false,
        error: null,
      });

      return response;

    } catch (error) {

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Invalid or expired OTP";

      set({
        loading: false,
        error: message,
      });

      throw error;
    }
  },

  // =========================================================
  // RESEND REGISTRATION OTP
  // =========================================================

  resendOTP: async (data) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const response =
        await authService.resendOTP(data);

      set({
        loading: false,
        error: null,
      });

      return response;

    } catch (error) {

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Failed to resend OTP";

      set({
        loading: false,
        error: message,
      });

      throw error;
    }
  },

  // =========================================================
  // FORGOT PASSWORD
  // =========================================================

  forgotPassword: async (data) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const response =
        await authService.forgotPassword(data);

      if (data?.email) {

        const email =
          data.email.trim().toLowerCase();

        localStorage.setItem(
          "resetEmail",
          email
        );

        set({
          resetEmail: email,
          loading: false,
          error: null,
        });

      } else {

        set({
          loading: false,
          error: null,
        });
      }

      return response;

    } catch (error) {

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Failed to send reset OTP";

      set({
        loading: false,
        error: message,
      });

      throw error;
    }
  },

  // =========================================================
  // SET RESET EMAIL
  // =========================================================

  setResetEmail: (email) => {

    if (!email) {
      return;
    }

    const normalizedEmail =
      email.trim().toLowerCase();

    localStorage.setItem(
      "resetEmail",
      normalizedEmail
    );

    set({
      resetEmail: normalizedEmail,
    });
  },

  // =========================================================
  // VERIFY RESET OTP
  // =========================================================

  verifyResetOTP: async (data) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const response =
        await authService.verifyResetOTP(data);

      set({
        loading: false,
        error: null,
      });

      return response;

    } catch (error) {

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Invalid or expired OTP";

      set({
        loading: false,
        error: message,
      });

      throw error;
    }
  },

  // =========================================================
  // RESET PASSWORD
  // =========================================================

  resetPassword: async (data) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const response =
        await authService.resetPassword(data);

      localStorage.removeItem("resetEmail");

      set({
        resetEmail: null,
        loading: false,
        error: null,
      });

      return response;

    } catch (error) {

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Password reset failed";

      set({
        loading: false,
        error: message,
      });

      throw error;
    }
  },

  // =========================================================
  // CHANGE PASSWORD
  // =========================================================

  changePassword: async (data) => {

    set({
      loading: true,
      error: null,
    });

    try {

      const response =
        await authService.changePassword(data);

      set({
        loading: false,
        error: null,
      });

      return response;

    } catch (error) {

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Password change failed";

      set({
        loading: false,
        error: message,
      });

      throw error;
    }
  },

  // =========================================================
  // LOGOUT
  // =========================================================

  logout: async () => {

    try {

      await authService.logout();

    } catch (error) {

      console.error(
        "Logout request failed:",
        error
      );

    } finally {

      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("resetEmail");

      set({
        user: null,
        token: null,
        resetEmail: null,
        loading: false,
        error: null,
      });
    }
  },

  // =========================================================
  // CLEAR ERROR
  // =========================================================

  clearError: () => {

    set({
      error: null,
    });
  },

}));

export default authStore;