import api from "./api";

const lessonService = {
  // =========================================================
  // AI LESSONS
  // =========================================================

  // Get AI-generated lesson list
  getAILessons: async (
    grade,
    subject = "algebra",
    language = "en"
  ) => {
    const response = await api.get("/lessons/ai", {
      params: {
        grade,
        subject,
        language,
      },
    });

    return response.data;
  },

  // Get single AI lesson
  getAILessonById: async (
    lessonId,
    grade,
    subject = "algebra",
    language = "en"
  ) => {
    const response = await api.get(
      `/lessons/ai/${lessonId}`,
      {
        params: {
          grade,
          subject,
          language,
        },
      }
    );

    return response.data;
  },

  // =========================================================
  // LESSONS
  // =========================================================

  getAll: async () => {
    const response = await api.get("/lessons");
    return response.data;
  },

  getById: async (lessonId) => {
    const response = await api.get(
      `/lessons/${lessonId}`
    );

    return response.data;
  },

  getBySubtopic: async (subtopicId) => {
    const response = await api.get(
      `/lessons/subtopic/${subtopicId}`
    );

    return response.data;
  },

  create: async (data) => {
    const response = await api.post(
      "/lessons",
      data
    );

    return response.data;
  },

  search: async (data) => {
    const response = await api.post(
      "/lessons/search",
      data
    );

    return response.data;
  },

  update: async (lessonId, data) => {
    const response = await api.put(
      `/lessons/${lessonId}`,
      data
    );

    return response.data;
  },

  delete: async (lessonId) => {
    const response = await api.delete(
      `/lessons/${lessonId}`
    );

    return response.data;
  },

  exists: async (lessonId) => {
    const response = await api.get(
      `/lessons/${lessonId}/exists`
    );

    return response.data;
  },

  // =========================================================
  // LESSON CONTENT
  // =========================================================

  createContent: async (data) => {
    const response = await api.post(
      "/lesson-content",
      data
    );

    return response.data;
  },

  getContent: async (contentId) => {
    const response = await api.get(
      `/lesson-content/${contentId}`
    );

    return response.data;
  },

  getAllContent: async () => {
    const response = await api.get(
      "/lesson-content"
    );

    return response.data;
  },

  getLessonContent: async (lessonId) => {
    const response = await api.get(
      `/lesson-content/lesson/${lessonId}`
    );

    return response.data;
  },

  updateContent: async (contentId, data) => {
    const response = await api.put(
      `/lesson-content/${contentId}`,
      data
    );

    return response.data;
  },

  deleteContent: async (contentId) => {
    const response = await api.delete(
      `/lesson-content/${contentId}`
    );

    return response.data;
  },

  // =========================================================
  // LESSON PROGRESS
  // =========================================================

  startLesson: async (lessonId) => {
    const response = await api.post(
      `/lesson-progress/lesson/${lessonId}/start`
    );

    return response.data;
  },

  updateProgress: async (lessonId, data) => {
    const response = await api.patch(
      `/lesson-progress/lesson/${lessonId}`,
      data
    );

    return response.data;
  },

  completeLesson: async (lessonId) => {
    const response = await api.post(
      `/lesson-progress/lesson/${lessonId}/complete`
    );

    return response.data;
  },

  getLessonProgress: async (lessonId) => {
    const response = await api.get(
      `/lesson-progress/lesson/${lessonId}`
    );

    return response.data;
  },

  getAllProgress: async () => {
    const response = await api.get(
      "/lesson-progress"
    );

    return response.data;
  },

  resetLesson: async (lessonId) => {
    const response = await api.post(
      `/lesson-progress/lesson/${lessonId}/reset`
    );

    return response.data;
  },

  deleteLessonProgress: async (lessonId) => {
    const response = await api.delete(
      `/lesson-progress/lesson/${lessonId}`
    );

    return response.data;
  },
};

export default lessonService;