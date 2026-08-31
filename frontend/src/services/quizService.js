import api from "./api";

const quizService = {
  // =========================================================
  // QUIZ
  // =========================================================

  getAll: async () => {
    const response = await api.get("/quizzes");
    return response.data;
  },

  getById: async (quizId) => {
    const response = await api.get(`/quizzes/${quizId}`);
    return response.data;
  },

  getBySubtopic: async (subtopicId) => {
    const response = await api.get(
      `/quizzes/subtopic/${subtopicId}`
    );
    return response.data;
  },

  getByDifficulty: async (difficultyLevel) => {
    const response = await api.get(
      `/quizzes/difficulty/${difficultyLevel}`
    );
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/quizzes", data);
    return response.data;
  },

  update: async (quizId, data) => {
    const response = await api.put(
      `/quizzes/${quizId}`,
      data
    );
    return response.data;
  },

  delete: async (quizId) => {
    const response = await api.delete(
      `/quizzes/${quizId}`
    );
    return response.data;
  },

  search: async (keyword) => {
    const response = await api.get("/quizzes/search", {
      params: {
        keyword,
      },
    });

    return response.data;
  },

  // =========================================================
  // AI QUIZ
  // =========================================================

  generateAIQuiz: async (data) => {
    const response = await api.post(
      "/quizzes/ai",
      data
    );

    return response.data;
  },

  // =========================================================
  // QUESTIONS
  // =========================================================

  getQuestions: async (quizId) => {
    const response = await api.get(
      `/questions/quiz/${quizId}`
    );

    return response.data;
  },

  getTeacherQuestions: async (quizId) => {
    const response = await api.get(
      `/questions/teacher/quiz/${quizId}`
    );

    return response.data;
  },

  getQuestion: async (questionId) => {
    const response = await api.get(
      `/questions/${questionId}`
    );

    return response.data;
  },

  createQuestion: async (data) => {
    const response = await api.post(
      "/questions",
      data
    );

    return response.data;
  },

  updateQuestion: async (questionId, data) => {
    const response = await api.put(
      `/questions/${questionId}`,
      data
    );

    return response.data;
  },

  deleteQuestion: async (questionId) => {
    const response = await api.delete(
      `/questions/${questionId}`
    );

    return response.data;
  },

  // =========================================================
  // QUIZ ATTEMPTS
  // =========================================================

  createAttempt: async (data) => {
    const response = await api.post(
      "/quiz-attempts",
      data
    );

    return response.data;
  },

  getMyAttempts: async () => {
    const response = await api.get(
      "/quiz-attempts/my"
    );

    return response.data;
  },

  getMyMixedAttempts: async () => {
    const response = await api.get(
      "/quiz-attempts/my/mixed"
    );

    return response.data;
  },

  getMyQuizAttempts: async (quizId) => {
    const response = await api.get(
      `/quiz-attempts/my/quiz/${quizId}`
    );

    return response.data;
  },

  getAttempt: async (attemptId) => {
    const response = await api.get(
      `/quiz-attempts/${attemptId}`
    );

    return response.data;
  },

  // =========================================================
  // MIXED QUIZ - AI MODULE
  // =========================================================

  generateMixedQuiz: async (data = {}) => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/ai/mixed-quiz/generate",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            grade: data.grade,
            questionCount: data.questionCount || 10,
            weakTopicIds: data.weakTopicIds || [],
            language: data.language || "en",
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Failed to generate mixed quiz."
        );
      }

      return result;
    } catch (error) {
      console.error(
        "AI Mixed Quiz Error:",
        error
      );

      throw error;
    }
  },

  // =========================================================
  // MIXED QUIZ - SPRING BOOT
  // =========================================================

  getDefaultMixedQuiz: async () => {
    const response = await api.get(
      "/mixed-quizzes/default"
    );

    return response.data;
  },

  getRandomQuestions: async (params = {}) => {
    const response = await api.get(
      "/mixed-quizzes/random-questions",
      {
        params,
      }
    );

    return response.data;
  },

  // =========================================================
  // AI QUIZ ANALYSIS
  // =========================================================

  analyzeQuiz: async (data) => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/ai/quiz/analyze",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Quiz analysis failed."
        );
      }

      return result;
    } catch (error) {
      console.error(
        "AI Quiz Analysis Error:",
        error
      );

      throw error;
    }
  },

  // =========================================================
  // AI QUIZ SCORE
  // =========================================================

  calculateAIScore: async (data) => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/ai/quiz/score",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Failed to calculate score."
        );
      }

      return result;
    } catch (error) {
      console.error(
        "AI Quiz Score Error:",
        error
      );

      throw error;
    }
  },

  // =========================================================
  // QUIZ ANSWERS
  // =========================================================

  getAnswer: async (answerId) => {
    const response = await api.get(
      `/quiz-answers/${answerId}`
    );

    return response.data;
  },

  getAnswers: async () => {
    const response = await api.get(
      "/quiz-answers"
    );

    return response.data;
  },

  getAttemptAnswers: async (attemptId) => {
    const response = await api.get(
      `/quiz-answers/attempt/${attemptId}`
    );

    return response.data;
  },

  getQuestionAnswers: async (questionId) => {
    const response = await api.get(
      `/quiz-answers/question/${questionId}`
    );

    return response.data;
  },
};

export default quizService;