import api from "./api";

const authService = {
  register: async (data) => {
    const response = await api.post("/auth/register", data);
    return response.data;
  },

  login: async (data) => {
    const response = await api.post("/auth/login", data);

    if (response.data?.token) {
      localStorage.setItem("token", response.data.token);
    }

    if (response.data?.user) {
      localStorage.setItem("user", JSON.stringify(response.data.user));
    }

    return response.data;
  },

  verifyOTP: async (data) => {
    const response = await api.post("/auth/verify-otp", data);
    return response.data;
  },

  resendOTP: async (data) => {
    const response = await api.post("/auth/resend-otp", data);
    return response.data;
  },

  forgotPassword: async (data) => {
    const response = await api.post("/auth/forgot-password", data);
    return response.data;
  },

  verifyResetOTP: async (data) => {
    const response = await api.post("/auth/verify-reset-otp", data);
    return response.data;
  },

  resetPassword: async (data) => {
    const response = await api.post("/auth/reset-password", data);
    return response.data;
  },

  changePassword: async (data) => {
    const response = await api.post("/auth/change-password", data);
    return response.data;
  },

  logout: async () => {
    try {
      const response = await api.post("/auth/logout");
      return response.data;
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  },
};

export default authService;