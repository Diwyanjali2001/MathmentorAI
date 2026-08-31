import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiMail,
  FiLock,
  FiBookOpen,
  FiBarChart2,
  FiMessageCircle,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

import { toast } from "react-hot-toast";

import loginImage from "../../assets/login.png";
import authStore from "../../store/authStore";

const Login = () => {
  const navigate = useNavigate();

  // =========================================================
  // ZUSTAND AUTH STORE
  // =========================================================

  const login = authStore((state) => state.login);
  const loading = authStore((state) => state.loading);

  // =========================================================
  // FORM STATE
  // =========================================================

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // =========================================================
  // PASSWORD VISIBILITY
  // =========================================================

  const [showPassword, setShowPassword] = useState(false);

  // =========================================================
  // HANDLE INPUT CHANGE
  // =========================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  // =========================================================
  // HANDLE LOGIN
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ---------------------------------------------------------
    // BASIC FRONTEND VALIDATION
    // ---------------------------------------------------------

    const email = form.email.trim().toLowerCase();
    const password = form.password;

    if (!email) {
      toast.error("Please enter your email.");
      return;
    }

    if (!password) {
      toast.error("Please enter your password.");
      return;
    }

    try {
      // -------------------------------------------------------
      // LOGIN THROUGH ZUSTAND AUTH STORE
      // -------------------------------------------------------

      const response = await login({
        email,
        password,
      });

      // -------------------------------------------------------
      // DEBUG LOGIN RESPONSE
      // -------------------------------------------------------

      console.log("====================================");
      console.log("LOGIN RESPONSE:", response);
      console.log("USER ID:", response?.userId);
      console.log("EMAIL:", response?.email);
      console.log("ROLE:", response?.role);
      console.log("TOKEN:", response?.token);
      console.log("====================================");

      // -------------------------------------------------------
      // CHECK LOGIN RESPONSE
      // -------------------------------------------------------

      if (!response) {
        toast.error("Login response not found.");
        return;
      }

      // -------------------------------------------------------
      // GET ROLE DIRECTLY FROM BACKEND RESPONSE
      // -------------------------------------------------------

      const role = String(response?.role || "")
        .trim()
        .toUpperCase();

      console.log("Normalized user role:", role);

      // -------------------------------------------------------
      // MAKE SURE ROLE EXISTS
      // -------------------------------------------------------

      if (!role) {
        console.error(
          "Login successful, but user role is missing.",
          response
        );

        toast.error(
          "Login successful, but user role was not found."
        );

        return;
      }

      // -------------------------------------------------------
      // CREATE USER OBJECT
      //
      // Backend LoginResponse does not return user object.
      // It returns userId, email and role separately.
      // -------------------------------------------------------

      const user = {
        userId: response?.userId,
        email: response?.email || email,
        role: role,
      };

      // -------------------------------------------------------
      // SAVE USER TO LOCAL STORAGE
      // -------------------------------------------------------

      localStorage.setItem("user", JSON.stringify(user));

      // -------------------------------------------------------
      // SAVE TOKEN
      // -------------------------------------------------------

      if (response?.token) {
        localStorage.setItem("token", response.token);
      }

      // -------------------------------------------------------
      // DEBUG STORED USER
      // -------------------------------------------------------

      console.log("Stored user:", user);
      console.log("Stored token:", localStorage.getItem("token"));

      // -------------------------------------------------------
      // LOGIN SUCCESS MESSAGE
      // -------------------------------------------------------

      toast.success("Login successful!");

      // -------------------------------------------------------
      // ROLE-BASED DASHBOARD REDIRECT
      // -------------------------------------------------------

      if (role === "STUDENT") {
        console.log("Redirecting to Student Dashboard...");

        navigate("/student/dashboard", {
          replace: true,
        });

        return;
      }

      if (role === "TEACHER") {
        console.log("Redirecting to Teacher Dashboard...");

        navigate("/teacher/dashboard", {
          replace: true,
        });

        return;
      }

      if (role === "ADMIN") {
        console.log("Redirecting to Admin Dashboard...");

        navigate("/admin/dashboard", {
          replace: true,
        });

        return;
      }

      // -------------------------------------------------------
      // UNKNOWN ROLE
      // -------------------------------------------------------

      console.error("Unknown user role:", role);

      toast.error(
        `User role "${role}" is not recognized.`
      );

      // Do not redirect to landing page.
      return;

    } catch (error) {
      // -------------------------------------------------------
      // LOGIN ERROR
      // -------------------------------------------------------

      console.error("Login error:", error);

      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Login failed. Please check your email and password.";

      toast.error(errorMessage);
    }
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50/60 to-purple-100/70 text-purple-950">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl items-center px-6 py-10 sm:px-8 lg:px-12">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* =====================================================
              LEFT SIDE
          ====================================================== */}

          <div className="flex flex-col justify-center">

            {/* Heading */}

            <div className="max-w-xl">
              <p className="text-lg font-semibold text-purple-700 sm:text-xl">
                Welcome to
              </p>

              <h1 className="mt-1 text-5xl font-extrabold tracking-tight text-purple-800 sm:text-6xl">
                Math Mentor
              </h1>

              <p className="mt-4 text-base font-medium text-purple-500 sm:text-lg">
                Your AI-Powered Math Learning Partner
              </p>
            </div>

            {/* Login Image */}

            <div className="mt-8 flex justify-center lg:justify-start">
              <img
                src={loginImage}
                alt="Student learning mathematics"
                className="h-auto w-full max-w-lg object-contain"
              />
            </div>

            {/* Feature Cards */}

            <div className="mt-6 w-full max-w-xl rounded-3xl border border-purple-100 bg-white/90 p-5 shadow-lg shadow-purple-100/50 backdrop-blur-sm">

              {/* Personalized Learning */}

              <div className="flex items-center gap-4 border-b border-purple-100 px-2 py-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                  <FiBookOpen className="text-xl" />
                </div>

                <div>
                  <h3 className="font-bold text-purple-900">
                    Personalized Learning
                  </h3>

                  <p className="mt-1 text-sm text-purple-500">
                    AI adapts to your learning style
                  </p>
                </div>
              </div>

              {/* Track Progress */}

              <div className="flex items-center gap-4 border-b border-purple-100 px-2 py-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                  <FiBarChart2 className="text-xl" />
                </div>

                <div>
                  <h3 className="font-bold text-purple-900">
                    Track Progress
                  </h3>

                  <p className="mt-1 text-sm text-purple-500">
                    Monitor your mathematics improvement
                  </p>
                </div>
              </div>

              {/* AI Tutor */}

              <div className="flex items-center gap-4 px-2 py-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                  <FiMessageCircle className="text-xl" />
                </div>

                <div>
                  <h3 className="font-bold text-purple-900">
                    AI Tutor Assistance
                  </h3>

                  <p className="mt-1 text-sm text-purple-500">
                    Get help whenever you need
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* =====================================================
              RIGHT SIDE LOGIN CARD
          ====================================================== */}

          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-3xl border border-purple-100 bg-white/95 p-7 shadow-xl shadow-purple-100/60 backdrop-blur-sm sm:p-9">

              {/* Login Title */}

              <div className="mb-8 text-center">
                <h2 className="text-3xl font-extrabold text-purple-800">
                  Login
                </h2>

                <p className="mt-2 text-sm text-purple-500">
                  Login to your MathMentor account
                </p>
              </div>

              {/* =================================================
                  LOGIN FORM
              ================================================== */}

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* =================================================
                    EMAIL
                ================================================== */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-purple-900">
                    Email Address
                  </label>

                  <label className="flex h-12 w-full items-center gap-3 rounded-xl border border-purple-100 bg-white px-4 transition-all focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-600/10">

                    <FiMail className="shrink-0 text-lg text-purple-500" />

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      autoComplete="email"
                      className="w-full bg-transparent text-sm text-purple-950 outline-none placeholder:text-purple-300"
                      required
                    />

                  </label>
                </div>

                {/* =================================================
                    PASSWORD
                ================================================== */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-purple-900">
                    Password
                  </label>

                  <label className="flex h-12 w-full items-center gap-3 rounded-xl border border-purple-100 bg-white px-4 transition-all focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-600/10">

                    <FiLock className="shrink-0 text-lg text-purple-500" />

                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="w-full bg-transparent text-sm text-purple-950 outline-none placeholder:text-purple-300"
                      required
                    />

                    {/* Show / Hide Password */}

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(
                          (previous) => !previous
                        )
                      }
                      className="shrink-0 text-purple-400 transition-colors hover:text-purple-700"
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showPassword ? (
                        <FiEyeOff className="text-lg" />
                      ) : (
                        <FiEye className="text-lg" />
                      )}
                    </button>

                  </label>
                </div>

                {/* =================================================
                    FORGOT PASSWORD
                ================================================== */}

                <div className="flex justify-end">
                  <Link
                    to="/forgot-password"
                    className="text-sm font-semibold text-purple-700 transition-colors hover:text-purple-900 hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>

                {/* =================================================
                    LOGIN BUTTON
                ================================================== */}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn h-12 min-h-12 w-full rounded-xl border-0 bg-purple-700 px-6 text-sm font-bold text-white shadow-lg shadow-purple-700/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Logging in...
                    </>
                  ) : (
                    <span>Login</span>
                  )}
                </button>

              </form>

              {/* =================================================
                  REGISTER
              ================================================== */}

              <div className="mt-7 text-center">
                <p className="text-sm text-purple-500">
                  Don't have an account?{" "}

                  <Link
                    to="/register"
                    className="font-bold text-purple-700 transition-colors hover:text-purple-900 hover:underline"
                  >
                    Register
                  </Link>
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;