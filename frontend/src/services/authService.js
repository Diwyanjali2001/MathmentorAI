import api from "./api";

const authService = {

  // =======================================================
  // REGISTER
  // =======================================================

  register: async (data) => {
    const response = await api.post("/auth/register", data);
    return response.data;
  },

  // =======================================================
  // LOGIN
  // =======================================================

  login: async (data) => {
    const response = await api.post("/auth/login", data);

    const loginData = response.data;

    // Save JWT token
    if (loginData?.token) {
      localStorage.setItem("token", loginData.token);
    }

    // Backend returns userId, email and role directly
    // So create the user object here.
    if (
      loginData?.userId !== undefined &&
      loginData?.email &&
      loginData?.role
    ) {
      const user = {
        id: loginData.userId,
        userId: loginData.userId,
        email: loginData.email,
        role: loginData.role,
      };

      localStorage.setItem("user", JSON.stringify(user));
    }

    return loginData;
  },

  // =======================================================
  // VERIFY REGISTRATION OTP
  // =======================================================

  verifyOTP: async (data) => {
    const response = await api.post(
      "/auth/verify-otp",
      data
    );

    return response.data;
  },

  // =======================================================
  // RESEND REGISTRATION OTP
  // =======================================================

  resendOTP: async (data) => {
    const response = await api.post(
      "/auth/resend-otp",
      data
    );

    return response.data;
  },

  // =======================================================
  // FORGOT PASSWORD
  // =======================================================

  forgotPassword: async (data) => {
    const response = await api.post(
      "/auth/forgot-password",
      data
    );

    return response.data;
  },

  // =======================================================
  // VERIFY RESET OTP
  // =======================================================

  verifyResetOTP: async (data) => {
    const response = await api.post(
      "/auth/verify-reset-otp",
      data
    );

    return response.data;
  },

  // =======================================================
  // RESET PASSWORD
  // =======================================================

  resetPassword: async (data) => {
    const response = await api.post(
      "/auth/reset-password",
      data
    );

    return response.data;
  },

  // =======================================================
  // CHANGE PASSWORD
  // =======================================================

  changePassword: async (data) => {
    const response = await api.post(
      "/auth/change-password",
      data
    );

    return response.data;
  },

  // =======================================================
  // LOGOUT
  // =======================================================

  logout: async () => {
    try {
      const response = await api.post("/auth/logout");
      return response.data;
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("resetEmail");
    }
  },

};

export default authService;