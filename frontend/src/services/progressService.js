import api from "./api";

const progressService = {
  getProgress: async () => {
    const response = await api.get("/progress");
    return response.data;
  },

  calculate: async (data) => {
    const response = await api.post("/progress/calculate", data);
    return response.data;
  },

  getSummary: async () => {
    const response = await api.get("/progress/summary");
    return response.data;
  },

  getTopicProgress: async (topicId) => {
    const response = await api.get(`/progress/topic/${topicId}`);
    return response.data;
  },

  getSubtopicProgress: async (subtopicId) => {
    const response = await api.get(
      `/progress/subtopic/${subtopicId}`
    );
    return response.data;
  },

  deleteProgress: async () => {
    const response = await api.delete("/progress");
    return response.data;
  },
};

export default progressService;