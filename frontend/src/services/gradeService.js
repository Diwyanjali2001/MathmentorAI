import api from "./api";

const gradeService = {
  getAll: async () => {
    const response = await api.get("/grades");
    return response.data;
  },

  getById: async (gradeId) => {
    const response = await api.get(`/grades/${gradeId}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/grades", data);
    return response.data;
  },

  update: async (gradeId, data) => {
    const response = await api.put(`/grades/${gradeId}`, data);
    return response.data;
  },

  delete: async (gradeId) => {
    const response = await api.delete(`/grades/${gradeId}`);
    return response.data;
  },

  exists: async (gradeId) => {
    const response = await api.get(`/grades/${gradeId}/exists`);
    return response.data;
  },
};

export default gradeService;