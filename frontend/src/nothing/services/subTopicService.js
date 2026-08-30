import api from "./api";

const subTopicService = {
  // Get all subtopics
  getAll: async () => {
    const response = await api.get("/subtopics");
    return response.data;
  },

  // Get subtopic by ID
  getById: async (subTopicId) => {
    const response = await api.get(`/subtopics/${subTopicId}`);
    return response.data;
  },

  // Get subtopics by topic
  getByTopic: async (topicId) => {
    const response = await api.get(`/subtopics/topic/${topicId}`);
    return response.data;
  },

  // Create subtopic
  create: async (data) => {
    const response = await api.post("/subtopics", data);
    return response.data;
  },

  // Update subtopic
  update: async (subTopicId, data) => {
    const response = await api.put(
      `/subtopics/${subTopicId}`,
      data
    );

    return response.data;
  },

  // Delete subtopic
  delete: async (subTopicId) => {
    const response = await api.delete(
      `/subtopics/${subTopicId}`
    );

    return response.data;
  },

  // Check whether subtopic exists
  exists: async (subTopicId) => {
    const response = await api.get(
      `/subtopics/${subTopicId}/exists`
    );

    return response.data;
  },
};

export default subTopicService;