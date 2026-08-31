import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiShield, FiMail, FiArrowLeft } from "react-icons/fi";
import { toast } from "react-hot-toast";

import authStore from "../../store/authStore";
import verifyOtpImage from "../../assets/verifyotp.png";

const VerifyOTP = () => {
  const navigate = useNavigate();

  // =========================================================
  // AUTH STORE
  // =========================================================

  const verifyOTP = authStore((state) => state.verifyOTP);
  const resendOTP = authStore((state) => state.resendOTP);
  const loading = authStore((state) => state.loading);

  // =========================================================
  // STATE
  // =========================================================

  const [email, setEmail] = useState(
    localStorage.getItem("registrationEmail") || ""
  );

  const [otp, setOtp] = useState("");
  const [resending, setResending] = useState(false);

  // =========================================================
  // VERIFY OTP
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Registration email not found.");
      return;
    }

    if (otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      await verifyOTP({
        email: email.trim().toLowerCase(),
        otp: otp,
      });

      toast.success("Email verified successfully.");

      // Remove registration email after successful verification
      localStorage.removeItem("registrationEmail");

      // Go to login
      navigate("/login");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          "Invalid or expired OTP."
      );
    }
  };

  // =========================================================
  // RESEND OTP
  // =========================================================

  const handleResendOTP = async () => {
    if (!email.trim()) {
      toast.error("Registration email not found.");
      return;
    }

    try {
      setResending(true);

      await resendOTP({
        email: email.trim().toLowerCase(),
      });

      toast.success("A new OTP has been sent to your email.");

      setOtp("");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          "Failed to resend OTP."
      );
    } finally {
      setResending(false);
    }
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-purple-50 px-4 py-6 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-2xl shadow-purple-100 lg:grid-cols-2">

          {/* =====================================================
              LEFT SIDE - IMAGE
          ====================================================== */}

          <div className="relative hidden min-h-[650px] items-center justify-center overflow-hidden bg-gradient-to-br from-purple-100 via-purple-50 to-white lg:flex">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-200/30 via-transparent to-white/60" />

            <div className="relative z-10 flex h-full w-full items-center justify-center p-8">
              <img
                src={verifyOtpImage}
                alt="Verify email illustration"
                className="h-auto max-h-[560px] w-full max-w-[520px] object-contain"
              />
            </div>
          </div>

          {/* =====================================================
              RIGHT SIDE - VERIFY OTP
          ====================================================== */}

          <div className="flex items-center justify-center bg-white px-6 py-10 sm:px-10 lg:px-12">
            <div className="w-full max-w-md">

              {/* Back to Login */}
              <Link
                to="/login"
                className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-purple-500 transition hover:text-purple-700"
              >
                <FiArrowLeft />
                Back to Login
              </Link>

              {/* Icon */}
              <div className="mb-6 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg shadow-purple-200">
                  <FiShield className="text-3xl" />
                </div>
              </div>

              {/* Heading */}
              <div className="text-center">
                <h1 className="text-3xl font-bold text-purple-700">
                  Verify Your Email
                </h1>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-purple-400">
                  Enter the 6-digit verification code sent to your email
                </p>
              </div>

              {/* =================================================
                  EMAIL
              ================================================== */}

              <div className="mt-7">
                <label className="mb-2 block text-sm font-semibold text-purple-700">
                  Email Address
                </label>

                <label className="flex h-12 items-center gap-3 rounded-xl border border-purple-300 bg-purple-50 px-4 transition focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-100">
                  <FiMail className="shrink-0 text-lg text-purple-500" />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);

                      localStorage.setItem(
                        "registrationEmail",
                        e.target.value
                      );
                    }}
                    placeholder="Enter your email"
                    className="w-full bg-transparent text-sm text-purple-800 outline-none placeholder:text-purple-300"
                    required
                  />
                </label>
              </div>

              {/* =================================================
                  OTP FORM
              ================================================== */}

              <form onSubmit={handleSubmit} className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-purple-700">
                  Verification Code
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => {
                    const value = e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 6);

                    setOtp(value);
                  }}
                  placeholder="000000"
                  className="h-14 w-full rounded-xl border border-purple-300 bg-purple-50 text-center text-2xl font-semibold tracking-[0.5em] text-purple-700 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100 placeholder:text-purple-300"
                  required
                />

                {/* Verify Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-purple-600 font-semibold text-white shadow-md shadow-purple-200 transition duration-200 hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading && (
                    <span className="loading loading-spinner loading-sm" />
                  )}

                  {loading ? "Verifying..." : "Verify Email"}
                </button>
              </form>

              {/* =================================================
                  RESEND OTP
              ================================================== */}

              <div className="mt-6 text-center">
                <p className="text-sm text-purple-400">
                  Didn't receive the code?
                </p>

                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={resending || loading}
                  className="mt-1 font-semibold text-purple-600 transition hover:text-purple-800 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {resending ? "Sending..." : "Resend OTP"}
                </button>
              </div>

              {/* =================================================
                  LOGIN
              ================================================== */}

              <div className="mt-7 border-t border-purple-100 pt-5 text-center">
                <span className="text-sm text-purple-400">
                  Already verified?{" "}
                </span>

                <Link
                  to="/login"
                  className="text-sm font-semibold text-purple-600 transition hover:text-purple-800 hover:underline"
                >
                  Login
                </Link>
              </div>

              {/* Small Security Message */}
              <div className="mt-6 rounded-xl border border-purple-100 bg-purple-50 px-4 py-3 text-center">
                <p className="text-xs leading-5 text-purple-400">
                  Your verification code is private. Never share your OTP
                  with anyone.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;