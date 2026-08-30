import { create } from "zustand";
import progressService from "../services/progressService";
import weakTopicService from "../services/weakTopicService";
import recommendationService from "../services/recommendationService";

const progressStore = create((set) => ({
  progress: [],
  summary: null,
  weakTopics: [],
  recommendations: [],
  loading: false,
  error: null,

  fetchProgress: async () => {
    set({ loading: true });

    try {
      const progress = await progressService.getProgress();

      set({
        progress,
        loading: false,
      });

      return progress;
    } catch (error) {
      set({
        loading: false,
        error: "Failed to load progress",
      });

      throw error;
    }
  },

  fetchSummary: async () => {
    const summary = await progressService.getSummary();

    set({ summary });

    return summary;
  },

  fetchWeakTopics: async () => {
    const weakTopics = await weakTopicService.getMy();

    set({ weakTopics });

    return weakTopics;
  },

  fetchRecommendations: async () => {
    const recommendations =
      await recommendationService.getMyActive();

    set({ recommendations });

    return recommendations;
  },

  clearError: () => set({ error: null }),
}));

export default progressStore;