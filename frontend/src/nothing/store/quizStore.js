import { create } from "zustand";
import quizService from "../services/quizService";

const quizStore = create((set) => ({
  quizzes: [],
  selectedQuiz: null,
  questions: [],
  attempts: [],
  currentQuestion: 0,
  answers: {},
  loading: false,
  error: null,

  fetchQuizzes: async () => {
    set({ loading: true, error: null });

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
        error: error.response?.data?.message || "Failed to load quizzes",
      });

      throw error;
    }
  },

  fetchQuiz: async (quizId) => {
    const quiz = await quizService.getById(quizId);

    set({
      selectedQuiz: quiz,
    });

    return quiz;
  },

  fetchQuestions: async (quizId) => {
    const questions = await quizService.getQuestions(quizId);

    set({
      questions,
      currentQuestion: 0,
      answers: {},
    });

    return questions;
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
        state.questions.length - 1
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
    const attempts = await quizService.getMyAttempts();

    set({
      attempts,
    });

    return attempts;
  },

  createAttempt: async (data) => {
    const attempt = await quizService.createAttempt(data);

    set((state) => ({
      attempts: [...state.attempts, attempt],
    }));

    return attempt;
  },

  resetQuiz: () => {
    set({
      selectedQuiz: null,
      questions: [],
      currentQuestion: 0,
      answers: {},
    });
  },
}));

export default quizStore;