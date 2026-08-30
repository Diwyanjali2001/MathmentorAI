import { create } from "zustand";
import lessonService from "../services/lessonService";

const lessonStore = create((set) => ({
  lessons: [],
  selectedLesson: null,
  lessonContent: [],
  progress: null,
  loading: false,
  error: null,

  fetchLessons: async () => {
    set({ loading: true, error: null });

    try {
      const lessons = await lessonService.getAll();

      set({
        lessons,
        loading: false,
      });

      return lessons;
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.message || "Failed to load lessons",
      });

      throw error;
    }
  },

  fetchLesson: async (lessonId) => {
    set({ loading: true });

    try {
      const lesson = await lessonService.getById(lessonId);

      set({
        selectedLesson: lesson,
        loading: false,
      });

      return lesson;
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.message || "Failed to load lesson",
      });

      throw error;
    }
  },

  fetchLessonContent: async (lessonId) => {
    const content = await lessonService.getLessonContent(lessonId);

    set({
      lessonContent: content,
    });

    return content;
  },

  startLesson: async (lessonId) => {
    const progress = await lessonService.startLesson(lessonId);

    set({ progress });

    return progress;
  },

  completeLesson: async (lessonId) => {
    const progress = await lessonService.completeLesson(lessonId);

    set({ progress });

    return progress;
  },

  clearError: () => set({ error: null }),
}));

export default lessonStore;