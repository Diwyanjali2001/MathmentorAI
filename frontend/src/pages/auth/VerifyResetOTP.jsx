import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiShield,
  FiMail,
  FiArrowLeft,
  FiCheckCircle,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import authStore from "../../store/authStore";

// Image
import verifyOtpImage from "../../assets/verifyrestotp.png";

const VerifyResetOTP = () => {
  const navigate = useNavigate();

  // =========================================================
  // AUTH STORE
  // =========================================================

  const verifyResetOTP = authStore(
    (state) => state.verifyResetOTP
  );

  const resetEmail = authStore(
    (state) => state.resetEmail
  );

  const storeLoading = authStore(
    (state) => state.loading
  );

  // =========================================================
  // LOCAL STATE
  // =========================================================

  const [otp, setOtp] = useState("");

  const [email, setEmail] = useState(
    resetEmail ||
      localStorage.getItem("resetEmail") ||
      ""
  );

  const [loading, setLoading] = useState(false);

  // =========================================================
  // VERIFY RESET OTP
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      toast.error("Reset email not found.");
      return;
    }

    if (otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      // Verify OTP with backend
      await verifyResetOTP({
        email: cleanEmail,
        otp: otp,
      });

      // IMPORTANT:
      // Save OTP so ResetPassword page can send it
      // with the reset-password request.
      localStorage.setItem("resetOTP", otp);

      // Also make sure email is saved
      localStorage.setItem("resetEmail", cleanEmail);

      toast.success("OTP verified successfully.");

      navigate("/reset-password");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          "Invalid or expired OTP."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // OTP INPUT
  // =========================================================

  const handleOtpChange = (e) => {
    const value = e.target.value
      .replace(/\D/g, "")
      .slice(0, 6);

    setOtp(value);
  };

  const isLoading = loading || storeLoading;

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-purple-50 px-4 py-8 sm:px-6">
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-2xl shadow-purple-100">

          <div className="grid min-h-[620px] md:grid-cols-2">

            {/* =====================================================
                LEFT IMAGE SECTION
            ====================================================== */}

            <div className="relative hidden items-center justify-center overflow-hidden bg-gradient-to-br from-purple-100 via-purple-50 to-white p-8 md:flex lg:p-10">

              {/* Decorative Background */}

              <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full bg-purple-200/40" />

              <div className="absolute -bottom-24 -right-20 h-56 w-56 rounded-full bg-purple-200/30" />

              {/* Image */}

              <div className="relative z-10 flex w-full flex-col items-center justify-center">

                <img
                  src={verifyOtpImage}
                  alt="Verify OTP"
                  className="w-full max-w-md object-contain"
                />

                <div className="mt-2 max-w-sm text-center">

                  <h2 className="text-2xl font-bold text-purple-800">
                    Secure Verification
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-purple-400">
                    Enter the verification code sent to your
                    email to continue securely.
                  </p>

                </div>

              </div>
            </div>

            {/* =====================================================
                RIGHT FORM SECTION
            ====================================================== */}

            <div className="flex items-center justify-center bg-white p-6 sm:p-8 lg:p-12">

              <div className="w-full max-w-md">

                {/* Icon */}

                <div className="mb-5 flex justify-center md:justify-start">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg shadow-purple-200">

                    <FiShield className="text-2xl" />

                  </div>

                </div>

                {/* Heading */}

                <div className="text-center md:text-left">

                  <h1 className="text-3xl font-bold text-purple-800">
                    Verify Reset OTP
                  </h1>

                  <p className="mt-2 text-sm leading-6 text-purple-400">
                    Enter the 6-digit verification code sent to
                    your email.
                  </p>

                </div>

                {/* Email */}

                <div className="mt-7">

                  <label className="mb-2 block text-sm font-semibold text-purple-700">
                    Email Address
                  </label>

                  <div className="flex h-12 items-center gap-3 rounded-xl border border-purple-200 bg-purple-50 px-4 transition focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-100">

                    <FiMail className="shrink-0 text-purple-500" />

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        const value = e.target.value;

                        setEmail(value);

                        localStorage.setItem(
                          "resetEmail",
                          value
                        );
                      }}
                      placeholder="Enter your email"
                      className="w-full bg-transparent text-sm text-purple-800 outline-none placeholder:text-purple-300"
                      required
                    />

                  </div>

                </div>

                {/* OTP Form */}

                <form
                  onSubmit={handleSubmit}
                  className="mt-5"
                >

                  <label className="mb-2 block text-sm font-semibold text-purple-700">
                    Verification Code
                  </label>

                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={otp}
                    onChange={handleOtpChange}
                    placeholder="000000"
                    className="h-16 w-full rounded-xl border border-purple-200 bg-purple-50 text-center text-2xl font-bold tracking-[0.5em] text-purple-700 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100 placeholder:text-purple-300"
                    required
                  />

                  {/* Verify Button */}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-purple-600 font-semibold text-white shadow-md shadow-purple-200 transition duration-200 hover:bg-purple-700 hover:shadow-lg hover:shadow-purple-200 disabled:cursor-not-allowed disabled:opacity-60"
                  >

                    {isLoading && (
                      <span className="loading loading-spinner loading-sm" />
                    )}

                    {isLoading
                      ? "Verifying..."
                      : "Verify OTP"}

                  </button>

                </form>

                {/* Information */}

                <div className="mt-5 flex items-start gap-3 rounded-xl border border-purple-100 bg-purple-50 p-4">

                  <FiCheckCircle className="mt-0.5 shrink-0 text-purple-500" />

                  <p className="text-xs leading-5 text-purple-500">
                    Please check your inbox and enter the OTP
                    you received. The code is required to reset
                    your password.
                  </p>

                </div>

                {/* Back */}

                <div className="mt-6 flex justify-center md:justify-start">

                  <Link
                    to="/forgot-password"
                    className="flex items-center gap-2 text-sm font-semibold text-purple-600 transition hover:text-purple-800 hover:underline"
                  >
                    <FiArrowLeft />
                    Back to Forgot Password
                  </Link>

                </div>

                {/* Login */}

                <div className="mt-5 border-t border-purple-100 pt-5 text-center md:text-left">

                  <span className="text-sm text-purple-400">
                    Remember your password?{" "}
                  </span>

                  <Link
                    to="/login"
                    className="text-sm font-semibold text-purple-600 transition hover:text-purple-800 hover:underline"
                  >
                    Login
                  </Link>

                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyResetOTP;