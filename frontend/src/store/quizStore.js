import { create } from "zustand";
import quizService from "../services/quizService";

const quizStore = create((set) => ({
  quizzes: [],
  selectedQuiz: null,
  questions: [],
  attempts: [],

  currentQuestion: 0,
  answers: {},

  aiQuiz: null,

  loading: false,
  error: null,

  fetchQuizzes: async () => {
    set({
      loading: true,
      error: null,
    });

    try {
      const quizzes = await quizService.getAll();

      set({
        quizzes,
        loading: false,
      });

      return quizzes;
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load quizzes",
      });

      throw error;
    }
  },

  fetchQuiz: async (quizId) => {
    set({
      loading: true,
      error: null,
    });

    try {
      const quiz = await quizService.getById(quizId);

      set({
        selectedQuiz: quiz,
        loading: false,
      });

      return quiz;
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load quiz",
      });

      throw error;
    }
  },

  fetchQuestions: async (quizId) => {
    set({
      loading: true,
      error: null,
    });

    try {
      const questions =
        await quizService.getQuestions(quizId);

      set({
        questions,
        currentQuestion: 0,
        answers: {},
        loading: false,
      });

      return questions;
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load questions",
      });

      throw error;
    }
  },

  generateAIQuiz: async (data) => {
    set({
      loading: true,
      error: null,
      aiQuiz: null,
      questions: [],
      currentQuestion: 0,
      answers: {},
    });

    try {
      const quiz =
        await quizService.generateAIQuiz(data);

      set({
        aiQuiz: quiz,
        questions: quiz.questions || [],
        currentQuestion: 0,
        answers: {},
        loading: false,
      });

      return quiz;
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to generate AI quiz",
      });

      throw error;
    }
  },

  setAnswer: (questionId, answer) => {
    set((state) => ({
      answers: {
        ...state.answers,
        [questionId]: answer,
      },
    }));
  },

  nextQuestion: () => {
    set((state) => ({
      currentQuestion: Math.min(
        state.currentQuestion + 1,
        Math.max(state.questions.length - 1, 0)
      ),
    }));
  },

  previousQuestion: () => {
    set((state) => ({
      currentQuestion: Math.max(
        state.currentQuestion - 1,
        0
      ),
    }));
  },

  fetchMyAttempts: async () => {
    set({
      loading: true,
      error: null,
    });

    try {
      const attempts =
        await quizService.getMyAttempts();

      set({
        attempts,
        loading: false,
      });

      return attempts;
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to load attempts",
      });

      throw error;
    }
  },

  createAttempt: async (data) => {
    set({
      loading: true,
      error: null,
    });

    try {
      const attempt =
        await quizService.createAttempt(data);

      set((state) => ({
        attempts: [
          ...state.attempts,
          attempt,
        ],
        loading: false,
      }));

      return attempt;
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Failed to create quiz attempt",
      });

      throw error;
    }
  },

  resetQuiz: () => {
    set({
      selectedQuiz: null,
      aiQuiz: null,
      questions: [],
      currentQuestion: 0,
      answers: {},
      error: null,
    });
  },

  clearAIQuiz: () => {
    set({
      aiQuiz: null,
      questions: [],
      currentQuestion: 0,
      answers: {},
      error: null,
    });
  },
}));

export default quizStore;