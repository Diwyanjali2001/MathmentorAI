export const getLanguageName = (language) => {
  switch (language) {
    case "EN":
      return "English";

    case "SI":
      return "සිංහල";

    default:
      return "English";
  }
};

export const getLanguageCode = (language) => {
  if (language === "English") return "EN";
  if (language === "සිංහල") return "SI";

  return language;
};