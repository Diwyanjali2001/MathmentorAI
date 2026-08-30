export const formatDate = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString();
};

export const formatPercentage = (value) => {
  if (value === null || value === undefined) {
    return "0%";
  }

  return `${Number(value).toFixed(1)}%`;
};

export const capitalize = (text) => {
  if (!text) return "";

  return text.charAt(0).toUpperCase() + text.slice(1);
};