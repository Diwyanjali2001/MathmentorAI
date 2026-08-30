import api from "./api";

const aiService = {
  ask: async (data) => {
    const response = await api.post(
      "/ai-tutor/ask",
      data
    );

    return response.data;
  },

  wrongAnswer: async (data) => {
    const response = await api.post(
      "/ai-tutor/wrong-answer",
      data
    );

    return response.data;
  },

  stepByStep: async (data) => {
    const response = await api.post(
      "/ai-tutor/step-by-step",
      data
    );

    return response.data;
  },

  getHistory: async () => {
    const response = await api.get(
      "/ai-tutor/history"
    );

    return response.data;
  },

  getHistoryById: async (historyId) => {
    const response = await api.get(
      `/ai-tutor/history/${historyId}`
    );

    return response.data;
  },

  deleteHistory: async (historyId) => {
    const response = await api.delete(
      `/ai-tutor/history/${historyId}`
    );

    return response.data;
  },

  clearHistory: async () => {
    const response = await api.delete(
      "/ai-tutor/history"
    );

    return response.data;
  },
};

export default aiService;