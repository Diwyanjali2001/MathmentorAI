import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiKey } from "react-icons/fi";
import { toast } from "react-hot-toast";
import authStore from "../../store/authStore";

// Image
import forgotPasswordImage from "../../assets/forgot-password.png";

const ForgotPassword = () => {
  const navigate = useNavigate();

  // =========================================================
  // AUTH STORE
  // =========================================================

  const forgotPassword = authStore(
    (state) => state.forgotPassword
  );

  const storeLoading = authStore(
    (state) => state.loading
  );

  // =========================================================
  // LOCAL STATE
  // =========================================================

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // =========================================================
  // HANDLE SUBMIT
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      toast.error("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      await forgotPassword({
        email: cleanEmail,
      });

      toast.success("Reset OTP sent to your email.");

      localStorage.setItem("resetEmail", cleanEmail);

      navigate("/verify-reset-otp");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          "Unable to send reset OTP."
      );
    } finally {
      setLoading(false);
    }
  };

  const isLoading = loading || storeLoading;

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-purple-50 px-4 py-8 sm:px-6">

      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">

        {/* Main Card */}
        <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-2xl shadow-purple-100">

          <div className="grid min-h-[600px] md:grid-cols-2">

            {/* =================================================
                LEFT SIDE - IMAGE
            ================================================= */}
            <div className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-100 via-purple-50 to-white p-8 md:p-10">

              {/* Decorative circles */}
              <div className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-purple-200/40" />

              <div className="absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-purple-200/30" />

              {/* Image */}
              <img
                src={forgotPasswordImage}
                alt="Forgot password illustration"
                className="relative z-10 w-full max-w-md object-contain drop-shadow-xl"
              />

            </div>

            {/* =================================================
                RIGHT SIDE - FORM
            ================================================= */}
            <div className="flex items-center justify-center bg-white p-8 sm:p-10 lg:p-12">

              <div className="w-full max-w-md">

                {/* Icon */}
                <div className="flex justify-center md:justify-start">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600 shadow-sm">

                    <FiKey className="text-2xl" />

                  </div>

                </div>

                {/* Heading */}
                <div className="mt-6">

                  <h1 className="text-3xl font-bold text-purple-800">
                    Forgot Password?
                  </h1>

                  <p className="mt-3 text-sm leading-6 text-purple-400">
                    Don't worry! Enter your email address and
                    we'll send you a 6-digit OTP to reset your
                    password.
                  </p>

                </div>

                {/* Form */}
                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-5"
                >

                  {/* Email */}
                  <div>

                    <label className="mb-2 block text-sm font-semibold text-purple-700">
                      Email Address
                    </label>

                    <div className="flex h-13 items-center gap-3 rounded-xl border border-purple-200 bg-purple-50 px-4 transition focus-within:border-purple-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-purple-100">

                      <FiMail className="shrink-0 text-xl text-purple-500" />

                      <input
                        type="email"
                        value={email}
                        onChange={(e) =>
                          setEmail(e.target.value)
                        }
                        placeholder="Enter your email"
                        className="w-full bg-transparent text-sm text-purple-800 outline-none placeholder:text-purple-300"
                        required
                      />

                    </div>

                  </div>

                  {/* Information */}
                  <div className="rounded-xl border border-purple-100 bg-purple-50 px-4 py-4">

                    <div className="flex items-start gap-3">

                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-600">

                        <FiKey className="text-sm" />

                      </div>

                      <div>

                        <p className="text-sm font-semibold text-purple-700">
                          Verification Code
                        </p>

                        <p className="mt-1 text-xs leading-5 text-purple-400">
                          We'll send a 6-digit verification
                          code to your email address.
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-purple-600 font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                  >

                    {isLoading && (
                      <span className="loading loading-spinner loading-sm" />
                    )}

                    {isLoading
                      ? "Sending OTP..."
                      : "Send Reset OTP"}

                  </button>

                </form>

                {/* Back to Login */}
                <div className="mt-7 border-t border-purple-100 pt-6 text-center">

                  <span className="text-sm text-purple-400">
                    Remember your password?{" "}
                  </span>

                  <Link
                    to="/login"
                    className="text-sm font-semibold text-purple-600 transition hover:text-purple-800 hover:underline"
                  >
                    Back to Login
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

export default ForgotPassword;