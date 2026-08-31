import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLock, FiKey, FiEye, FiEyeOff, FiMail, FiCheckCircle } from "react-icons/fi";

import authStore from "../../store/authStore";
import resetPasswordImage from "../../assets/reset-password.png";

const ResetPassword = () => {
  const navigate = useNavigate();

  const {
    resetPassword,
    resetEmail,
    loading,
    error,
    clearError,
  } = authStore();

  // =========================================================
  // STATE
  // =========================================================

  const [otp, setOtp] = useState("");

  const [newPassword, setNewPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [successMessage, setSuccessMessage] = useState("");

  const [localError, setLocalError] = useState("");

  // =========================================================
  // EMAIL
  // =========================================================

  const email =
    resetEmail ||
    localStorage.getItem("resetEmail") ||
    "";

  // =========================================================
  // HANDLE SUBMIT
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear previous messages
    setLocalError("");
    setSuccessMessage("");
    clearError();

    // =======================================================
    // EMAIL VALIDATION
    // =======================================================

    if (!email) {
      setLocalError(
        "Reset email not found. Please start the password reset process again."
      );
      return;
    }

    // =======================================================
    // OTP VALIDATION
    // =======================================================

    if (!otp.trim()) {
      setLocalError("Please enter the OTP.");
      return;
    }

    if (otp.trim().length !== 6) {
      setLocalError("OTP must contain 6 digits.");
      return;
    }

    // =======================================================
    // PASSWORD VALIDATION
    // =======================================================

    if (!newPassword) {
      setLocalError("Please enter your new password.");
      return;
    }

    if (!confirmPassword) {
      setLocalError("Please confirm your new password.");
      return;
    }

    if (newPassword.length < 6) {
      setLocalError(
        "Password must be at least 6 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setLocalError(
        "New password and confirm password do not match."
      );
      return;
    }

    // =======================================================
    // REQUEST DATA
    // =======================================================

    const resetData = {
      email: email.trim().toLowerCase(),
      otp: otp.trim(),
      newPassword: newPassword,
      confirmPassword: confirmPassword,
    };

    console.log("Reset Password Request:", {
      email: resetData.email,
      otp: resetData.otp,
      hasNewPassword: Boolean(resetData.newPassword),
      hasConfirmPassword: Boolean(
        resetData.confirmPassword
      ),
    });

    // =======================================================
    // RESET PASSWORD
    // =======================================================

    try {
      await resetPassword(resetData);

      // =====================================================
      // SUCCESS
      // =====================================================

      setSuccessMessage(
        "Password reset successfully. Redirecting to login..."
      );

      // =====================================================
      // REDIRECT TO LOGIN
      // =====================================================

      setTimeout(() => {
        navigate("/login", {
          replace: true,
        });
      }, 1500);
    } catch (err) {
      console.error(
        "Reset password error:",
        err
      );

      // Store error is already handled by authStore.
      // Fallback error
      if (
        !err?.response?.data?.message &&
        !err?.response?.data?.error
      ) {
        setLocalError(
          err?.message ||
            "Password reset failed. Please try again."
        );
      }
    }
  };

  // =========================================================
  // OTP CHANGE
  // =========================================================

  const handleOtpChange = (e) => {
    const value = e.target.value;

    // Only allow numbers
    const numericValue = value.replace(/\D/g, "");

    setOtp(numericValue);

    if (localError) {
      setLocalError("");
    }

    if (error) {
      clearError();
    }
  };

  // =========================================================
  // PASSWORD CHANGE
  // =========================================================

  const handlePasswordChange = (e) => {
    setNewPassword(e.target.value);

    if (localError) {
      setLocalError("");
    }

    if (error) {
      clearError();
    }
  };

  // =========================================================
  // CONFIRM PASSWORD CHANGE
  // =========================================================

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);

    if (localError) {
      setLocalError("");
    }

    if (error) {
      clearError();
    }
  };

  // =========================================================
  // DISPLAY ERROR
  // =========================================================

  const displayError = localError || error;

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-8">

      <div className="w-full max-w-5xl">

        <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_rgba(124,58,237,0.15)] border border-purple-100">

          {/* =================================================
              LEFT SIDE - IMAGE
          ================================================= */}

          <div className="hidden lg:flex relative items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-100 p-10">

            <div className="absolute top-8 left-8 w-20 h-20 rounded-full bg-purple-200/40 blur-2xl"></div>

            <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-violet-200/40 blur-3xl"></div>

            <div className="relative z-10 flex flex-col items-center text-center">

              <img
                src={resetPasswordImage}
                alt="Reset Password"
                className="w-full max-w-md h-auto object-contain drop-shadow-[0_15px_25px_rgba(124,58,237,0.12)]"
              />

              <div className="mt-4 max-w-md">

                <h2 className="text-2xl font-bold text-purple-700">
                  Create a New Password
                </h2>

                <p className="mt-2 text-sm leading-6 text-purple-400">
                  Keep your account secure by creating a
                  strong and unique password.
                </p>

              </div>

            </div>
          </div>

          {/* =================================================
              RIGHT SIDE - FORM
          ================================================= */}

          <div className="p-6 sm:p-8 lg:p-12">

            {/* =================================================
                MOBILE IMAGE
            ================================================= */}

            <div className="flex lg:hidden justify-center mb-5">

              <img
                src={resetPasswordImage}
                alt="Reset Password"
                className="w-44 h-44 object-contain"
              />

            </div>

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="mb-8">

              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 mb-4">

                <FiLock size={23} />

              </div>

              <h1 className="text-3xl font-bold text-purple-800">
                Reset Password
              </h1>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Enter the OTP sent to your email and
                create your new password.
              </p>

            </div>

            {/* =================================================
                EMAIL
            ================================================= */}

            <div className="mb-5">

              <label className="block mb-2 text-sm font-semibold text-purple-800">
                Email Address
              </label>

              <div className="relative">

                <FiMail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400"
                  size={18}
                />

                <input
                  type="email"
                  value={email}
                  disabled
                  className="w-full h-12 rounded-xl border border-purple-100 bg-purple-50/60 pl-11 pr-4 text-sm text-purple-700 outline-none"
                />

              </div>

            </div>

            {/* =================================================
                ERROR
            ================================================= */}

            {displayError && (
              <div className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3">

                <p className="text-sm font-medium text-red-600">
                  {displayError}
                </p>

              </div>
            )}

            {/* =================================================
                SUCCESS
            ================================================= */}

            {successMessage && (
              <div className="mb-5 flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 px-4 py-3">

                <FiCheckCircle
                  className="text-green-600 shrink-0"
                  size={20}
                />

                <p className="text-sm font-medium text-green-700">
                  {successMessage}
                </p>

              </div>
            )}

            {/* =================================================
                FORM
            ================================================= */}

            <form onSubmit={handleSubmit}>

              {/* =================================================
                  OTP
              ================================================= */}

              <div className="mb-5">

                <label className="block mb-2 text-sm font-semibold text-purple-800">
                  OTP
                </label>

                <div className="relative">

                  <FiKey
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400"
                    size={18}
                  />

                  <input
                    type="text"
                    value={otp}
                    onChange={handleOtpChange}
                    placeholder="Enter 6-digit OTP"
                    maxLength={6}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    disabled={loading}
                    className="w-full h-12 rounded-xl border border-purple-200 bg-white pl-11 pr-4 text-sm text-gray-700 placeholder:text-gray-400 outline-none transition-all focus:border-purple-500 focus:ring-4 focus:ring-purple-100 disabled:bg-gray-50"
                  />

                </div>

              </div>

              {/* =================================================
                  NEW PASSWORD
              ================================================= */}

              <div className="mb-5">

                <label className="block mb-2 text-sm font-semibold text-purple-800">
                  New Password
                </label>

                <div className="relative">

                  <FiLock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400"
                    size={18}
                  />

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={newPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    disabled={loading}
                    className="w-full h-12 rounded-xl border border-purple-200 bg-white pl-11 pr-12 text-sm text-gray-700 placeholder:text-gray-400 outline-none transition-all focus:border-purple-500 focus:ring-4 focus:ring-purple-100 disabled:bg-gray-50"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    disabled={loading}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-700 transition-colors"
                  >
                    {showPassword ? (
                      <FiEyeOff size={18} />
                    ) : (
                      <FiEye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* =================================================
                  PASSWORD REQUIREMENT
              ================================================= */}

              {newPassword && (
                <div className="mb-5 rounded-xl bg-purple-50 px-4 py-3">

                  <p
                    className={`text-xs ${
                      newPassword.length >= 6
                        ? "text-purple-700"
                        : "text-purple-400"
                    }`}
                  >
                    • Password must contain at least
                    6 characters
                  </p>

                </div>
              )}

              {/* =================================================
                  CONFIRM PASSWORD
              ================================================= */}

              <div className="mb-2">

                <label className="block mb-2 text-sm font-semibold text-purple-800">
                  Confirm Password
                </label>

                <div className="relative">

                  <FiLock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400"
                    size={18}
                  />

                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    value={confirmPassword}
                    onChange={
                      handleConfirmPasswordChange
                    }
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    disabled={loading}
                    className={`w-full h-12 rounded-xl border bg-white pl-11 pr-12 text-sm text-gray-700 placeholder:text-gray-400 outline-none transition-all focus:ring-4 disabled:bg-gray-50 ${
                      confirmPassword
                        ? newPassword ===
                          confirmPassword
                          ? "border-green-300 focus:border-green-500 focus:ring-green-100"
                          : "border-red-300 focus:border-red-500 focus:ring-red-100"
                        : "border-purple-200 focus:border-purple-500 focus:ring-purple-100"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    disabled={loading}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-700 transition-colors"
                  >
                    {showConfirmPassword ? (
                      <FiEyeOff size={18} />
                    ) : (
                      <FiEye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* =================================================
                  PASSWORD MATCH
              ================================================= */}

              {confirmPassword && (
                <div className="mb-6 mt-2">

                  {newPassword ===
                  confirmPassword ? (
                    <p className="flex items-center gap-2 text-xs font-medium text-green-600">

                      <FiCheckCircle size={14} />

                      Passwords match.

                    </p>
                  ) : (
                    <p className="text-xs font-medium text-red-500">
                      Passwords do not match.
                    </p>
                  )}

                </div>
              )}

              {!confirmPassword && (
                <div className="mb-6" />
              )}

              {/* =================================================
                  RESET BUTTON
              ================================================= */}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl bg-purple-600 text-white font-semibold text-sm shadow-lg shadow-purple-200 transition-all duration-200 hover:bg-purple-700 hover:shadow-purple-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading ? (
                  <span className="flex items-center justify-center gap-2">

                    <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin"></span>

                    Resetting Password...

                  </span>
                ) : (
                  "Reset Password"
                )}

              </button>

            </form>

            {/* =================================================
                BACK TO LOGIN
            ================================================= */}

            <div className="mt-6 text-center">

              <button
                type="button"
                onClick={() =>
                  navigate("/login")
                }
                disabled={loading}
                className="text-sm font-semibold text-purple-600 hover:text-purple-800 transition-colors"
              >
                ← Back to Login
              </button>

            </div>

            {/* =================================================
                FOOTER
            ================================================= */}

            <p className="mt-8 text-center text-xs text-gray-400">
              Your password will be updated securely.
            </p>

          </div>
        </div>

      </div>

    </div>
  );
};

export default ResetPassword;