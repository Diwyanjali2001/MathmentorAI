import api from "./api";

const authService = {
  register: async (data) => {
    const response = await api.post("/auth/register", data);
    return response.data;
  },

  login: async (data) => {
    const response = await api.post("/auth/login", data);
    const loginData = response.data;

    if (loginData?.token) {
      localStorage.setItem("token", loginData.token);

      // LoginResponse contains userId/email/role, not user{}.
      // Fetch the complete profile after storing the JWT.
      const meResponse = await api.get("/users/me");
      localStorage.setItem("user", JSON.stringify(meResponse.data));

      return { ...loginData, user: meResponse.data };
    }

    return loginData;
  },

  verifyOTP: async (data) => (await api.post("/auth/verify-otp", data)).data,
  resendOTP: async (data) => (await api.post("/auth/resend-otp", data)).data,
  forgotPassword: async (data) => (await api.post("/auth/forgot-password", data)).data,
  verifyResetOTP: async (data) => (await api.post("/auth/verify-reset-otp", data)).data,
  resetPassword: async (data) => (await api.post("/auth/reset-password", data)).data,
  changePassword: async (data) => (await api.post("/auth/change-password", data)).data,

  logout: async () => {
    try {
      return (await api.post("/auth/logout")).data;
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("pendingVerificationEmail");
      localStorage.removeItem("pendingResetEmail");
      localStorage.removeItem("pendingResetOtp");
    }
  },
};

export default authService;
