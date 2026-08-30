import api from "./api";

const weakTopicService = {
  getAll: async () => {
    const response = await api.get("/weak-topics");
    return response.data;
  },

  getMy: async () => {
    const response = await api.get("/weak-topics/my");
    return response.data;
  },

  getByUser: async (userId) => {
    const response = await api.get(
      `/weak-topics/user/${userId}`
    );
    return response.data;
  },

  getById: async (weakTopicId) => {
    const response = await api.get(
      `/weak-topics/${weakTopicId}`
    );
    return response.data;
  },

  getByTopic: async (topicId) => {
    const response = await api.get(
      `/weak-topics/topic/${topicId}`
    );
    return response.data;
  },

  getBySubtopic: async (subtopicId) => {
    const response = await api.get(
      `/weak-topics/subtopic/${subtopicId}`
    );
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/weak-topics", data);
    return response.data;
  },

  update: async (weakTopicId, data) => {
    const response = await api.put(
      `/weak-topics/${weakTopicId}`,
      data
    );
    return response.data;
  },

  delete: async (weakTopicId) => {
    const response = await api.delete(
      `/weak-topics/${weakTopicId}`
    );
    return response.data;
  },

  deleteMy: async () => {
    const response = await api.delete("/weak-topics/my");
    return response.data;
  },
};

export default weakTopicService;