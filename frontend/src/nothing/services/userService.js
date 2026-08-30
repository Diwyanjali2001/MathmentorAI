import api from "./api";

const userService = {
  getMe: async () => {
    const response = await api.get("/users/me");
    return response.data;
  },

  updateMe: async (data) => {
    const response = await api.put("/users/me", data);
    return response.data;
  },

  updateMyLanguage: async (language) => {
    const response = await api.patch("/users/me/language", {
      language,
    });

    return response.data;
  },

  deleteMe: async () => {
    const response = await api.delete("/users/me");
    return response.data;
  },

  getUser: async (userId) => {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  },

  updateUser: async (userId, data) => {
    const response = await api.put(`/users/${userId}`, data);
    return response.data;
  },

  updateUserLanguage: async (userId, language) => {
    const response = await api.patch(`/users/${userId}/language`, {
      language,
    });

    return response.data;
  },

  enableUser: async (userId) => {
    const response = await api.patch(`/users/${userId}/enable`);
    return response.data;
  },

  disableUser: async (userId) => {
    const response = await api.patch(`/users/${userId}/disable`);
    return response.data;
  },

  deleteUser: async (userId) => {
    const response = await api.delete(`/users/${userId}`);
    return response.data;
  },

  getUsers: async () => {
    const response = await api.get("/users");
    return response.data;
  },
};

export default userService;