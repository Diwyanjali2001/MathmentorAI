import api from "./api";

const reportService = {
  getMyReport: async () => {
    const response = await api.get("/student-reports/my");
    return response.data;
  },

  getStudentReport: async (userId) => {
    const response = await api.get(
      `/student-reports/student/${userId}`
    );

    return response.data;
  },

  getMyWeakTopics: async () => {
    const response = await api.get(
      "/student-reports/my/weak-topics"
    );

    return response.data;
  },

  getStudentWeakTopics: async (userId) => {
    const response = await api.get(
      `/student-reports/student/${userId}/weak-topics`
    );

    return response.data;
  },

  getMyQuizHistory: async () => {
    const response = await api.get(
      "/student-reports/my/quiz-history"
    );

    return response.data;
  },

  getStudentQuizHistory: async (userId) => {
    const response = await api.get(
      `/student-reports/student/${userId}/quiz-history`
    );

    return response.data;
  },

  getMyLessonHistory: async () => {
    const response = await api.get(
      "/student-reports/my/lesson-history"
    );

    return response.data;
  },

  getStudentLessonHistory: async (userId) => {
    const response = await api.get(
      `/student-reports/student/${userId}/lesson-history`
    );

    return response.data;
  },
};

export default reportService;