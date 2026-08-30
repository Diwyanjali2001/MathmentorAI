export const getGradeLabel = (grade) => {
  if (!grade) return "";

  if (typeof grade === "object") {
    return grade.name || grade.gradeName || `Grade ${grade.id}`;
  }

  return `Grade ${grade}`;
};

export const getGradeNumber = (grade) => {
  if (!grade) return null;

  if (typeof grade === "object") {
    return grade.id || grade.gradeNumber;
  }

  return Number(grade);
};