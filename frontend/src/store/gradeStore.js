import { create } from "zustand";
import gradeService from "../services/gradeService";

const gradeStore = create((set) => ({
  grades: [],
  selectedGrade: null,
  loading: false,
  error: null,

  fetchGrades: async () => {
    set({ loading: true, error: null });

    try {
      const grades = await gradeService.getAll();

      set({
        grades,
        loading: false,
      });

      return grades;
    } catch (error) {
      set({
        loading: false,
        error: error.response?.data?.message || "Failed to load grades",
      });

      throw error;
    }
  },

  setSelectedGrade: (grade) => {
    set({ selectedGrade: grade });
  },

  clearError: () => set({ error: null }),
}));

export default gradeStore;