export const isRequired = (value) => {
  return value !== null &&
         value !== undefined &&
         value.toString().trim() !== "";
};

export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isValidPassword = (password) => {
  return password && password.length >= 8;
};

export const isValidOTP = (otp) => {
  return /^\d{6}$/.test(otp);
};