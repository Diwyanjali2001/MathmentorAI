import api from "./api";

const topicService = {
  getAll: async () => {
    const response = await api.get("/topics");
    return response.data;
  },

  getById: async (topicId) => {
    const response = await api.get(`/topics/${topicId}`);
    return response.data;
  },

  getBySubject: async (subjectId) => {
    const response = await api.get(`/topics/subject/${subjectId}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/topics", data);
    return response.data;
  },

  update: async (topicId, data) => {
    const response = await api.put(`/topics/${topicId}`, data);
    return response.data;
  },

  delete: async (topicId) => {
    const response = await api.delete(`/topics/${topicId}`);
    return response.data;
  },

  exists: async (topicId) => {
    const response = await api.get(`/topics/${topicId}/exists`);
    return response.data;
  },
};

export default topicService;