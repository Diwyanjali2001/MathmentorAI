import api from "./api";

const recommendationService = {
  create: async (data) => {
    const response = await api.post("/recommendations", data);
    return response.data;
  },

  generate: async (data) => {
    const response = await api.post(
      "/recommendations/generate",
      data
    );

    return response.data;
  },

  getMy: async () => {
    const response = await api.get("/recommendations/my");
    return response.data;
  },

  getMyActive: async () => {
    const response = await api.get(
      "/recommendations/my/active"
    );

    return response.data;
  },

  getByUser: async (userId) => {
    const response = await api.get(
      `/recommendations/user/${userId}`
    );

    return response.data;
  },

  getById: async (recommendationId) => {
    const response = await api.get(
      `/recommendations/${recommendationId}`
    );

    return response.data;
  },

  complete: async (recommendationId) => {
    const response = await api.patch(
      `/recommendations/${recommendationId}/complete`
    );

    return response.data;
  },

  reopen: async (recommendationId) => {
    const response = await api.patch(
      `/recommendations/${recommendationId}/reopen`
    );

    return response.data;
  },

  delete: async (recommendationId) => {
    const response = await api.delete(
      `/recommendations/${recommendationId}`
    );

    return response.data;
  },

  deleteMy: async () => {
    const response = await api.delete("/recommendations/my");
    return response.data;
  },
};

export default recommendationService;