import { create } from "zustand";

const languageStore = create((set) => ({
  language: localStorage.getItem("language") || "EN",

  setLanguage: (language) => {
    localStorage.setItem("language", language);
    set({ language });
  },
}));

export default languageStore;