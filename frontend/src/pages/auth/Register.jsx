import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiUser,
  FiMail,
  FiLock,
  FiBookOpen,
  FiCheckCircle,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

import { toast } from "react-hot-toast";

import registerImage from "../../assets/register.png";
import logo from "../../assets/logo.png";
import authStore from "../../store/authStore";

const Register = () => {
  const navigate = useNavigate();

  // =========================================================
  // ZUSTAND AUTH STORE
  // =========================================================

  const register = authStore((state) => state.register);
  const loading = authStore((state) => state.loading);

  // =========================================================
  // FORM STATE
  // =========================================================

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    gradeId: "",
    language: "ENGLISH",
    role: "STUDENT",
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
  // HANDLE REGISTER
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const firstName = form.firstName.trim();
    const lastName = form.lastName.trim();
    const email = form.email.trim().toLowerCase();
    const password = form.password;
    const gradeId = Number(form.gradeId);
    const language = form.language;
    const role = form.role;

    // ---------------------------------------------------------
    // VALIDATION
    // ---------------------------------------------------------

    if (!firstName) {
      toast.error("Please enter your first name.");
      return;
    }

    if (!lastName) {
      toast.error("Please enter your last name.");
      return;
    }

    if (!email) {
      toast.error("Please enter your email.");
      return;
    }

    if (!password) {
      toast.error("Please enter your password.");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    if (!form.gradeId) {
      toast.error("Please select your grade.");
      return;
    }

    if (!role) {
      toast.error("Please select your role.");
      return;
    }

    // =========================================================
    // REGISTER DATA
    // =========================================================

    const registerData = {
      firstName,
      lastName,
      email,
      password,
      gradeId,
      language,
      role,
    };

    console.log("====================================");
    console.log("REGISTER DATA:", registerData);
    console.log("====================================");

    try {
      // -------------------------------------------------------
      // REGISTER THROUGH ZUSTAND
      // -------------------------------------------------------

      const response = await register(registerData);

      console.log("REGISTER RESPONSE:", response);

      // -------------------------------------------------------
      // SUCCESS
      // -------------------------------------------------------

      toast.success(
        "Registration successful! Please verify your email."
      );

      // -------------------------------------------------------
      // GO TO OTP VERIFICATION PAGE
      // EMAIL IS PASSED TO VERIFY OTP PAGE
      // -------------------------------------------------------

      navigate("/verify-otp", {
        replace: true,
        state: {
          email: email,
        },
      });

    } catch (error) {
      // -------------------------------------------------------
      // REGISTER ERROR
      // -------------------------------------------------------

      console.error("Registration error:", error);

      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Registration failed. Please try again.";

      toast.error(errorMessage);
    }
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50/60 to-purple-100/70 text-purple-950">

      {/* =====================================================
          TOP LEFT LOGO
      ====================================================== */}

      <div className="absolute left-5 top-5 z-20 flex items-center gap-3 sm:left-8 sm:top-7">

        <img
          src={logo}
          alt="Math Mentor Logo"
          className="h-11 w-11 object-contain"
        />

        <div>
          <h1 className="text-lg font-extrabold leading-none text-purple-800">
            Math Mentor
          </h1>

          <p className="mt-1 text-[11px] font-medium text-purple-500">
            AI-Powered Math Learning
          </p>
        </div>

      </div>

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div className="mx-auto flex min-h-screen w-full max-w-7xl items-center px-5 pb-8 pt-24 sm:px-8 lg:px-12 lg:pt-10">

        <div className="grid w-full items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* =================================================
              LEFT SIDE - REGISTER FORM
          ================================================== */}

          <div className="flex justify-center lg:justify-start">

            <div className="w-full max-w-xl rounded-3xl border border-purple-100 bg-white/95 p-6 shadow-xl shadow-purple-100/60 sm:p-8">

              {/* Register Heading */}

              <div className="mb-7">

                <p className="text-sm font-semibold text-purple-600">
                  Create your account
                </p>

                <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-purple-900 sm:text-4xl">
                  Register
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Join Math Mentor and start your learning journey.
                </p>

              </div>

              {/* =================================================
                  REGISTER FORM
              ================================================== */}

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >

                {/* FIRST NAME + LAST NAME */}

                <div className="grid gap-4 sm:grid-cols-2">

                  {/* First Name */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-purple-900">
                      First Name
                    </label>

                    <div className="flex h-12 items-center gap-3 rounded-xl border border-purple-100 bg-white px-4 transition-all focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-600/10">

                      <FiUser className="shrink-0 text-lg text-purple-500" />

                      <input
                        type="text"
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        placeholder="First name"
                        className="w-full bg-transparent text-sm text-purple-950 outline-none placeholder:text-gray-300"
                        required
                      />

                    </div>

                  </div>

                  {/* Last Name */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-purple-900">
                      Last Name
                    </label>

                    <div className="flex h-12 items-center gap-3 rounded-xl border border-purple-100 bg-white px-4 transition-all focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-600/10">

                      <FiUser className="shrink-0 text-lg text-purple-500" />

                      <input
                        type="text"
                        name="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        placeholder="Last name"
                        className="w-full bg-transparent text-sm text-purple-950 outline-none placeholder:text-gray-300"
                        required
                      />

                    </div>

                  </div>

                </div>

                {/* EMAIL */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-purple-900">
                    Email Address
                  </label>

                  <div className="flex h-12 items-center gap-3 rounded-xl border border-purple-100 bg-white px-4 transition-all focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-600/10">

                    <FiMail className="shrink-0 text-lg text-purple-500" />

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      autoComplete="email"
                      className="w-full bg-transparent text-sm text-purple-950 outline-none placeholder:text-gray-300"
                      required
                    />

                  </div>

                </div>

                {/* PASSWORD */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-purple-900">
                    Password
                  </label>

                  <div className="flex h-12 items-center gap-3 rounded-xl border border-purple-100 bg-white px-4 transition-all focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-600/10">

                    <FiLock className="shrink-0 text-lg text-purple-500" />

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Create a password"
                      autoComplete="new-password"
                      className="w-full bg-transparent text-sm text-purple-950 outline-none placeholder:text-gray-300"
                      required
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((previous) => !previous)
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

                  </div>

                </div>

                {/* GRADE + LANGUAGE */}

                <div className="grid gap-4 sm:grid-cols-2">

                  {/* Grade */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-purple-900">
                      Grade
                    </label>

                    <div className="flex h-12 items-center gap-3 rounded-xl border border-purple-100 bg-white px-4 transition-all focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-600/10">

                      <FiBookOpen className="shrink-0 text-lg text-purple-500" />

                      <select
                        name="gradeId"
                        value={form.gradeId}
                        onChange={handleChange}
                        className="w-full bg-transparent text-sm text-purple-950 outline-none"
                        required
                      >

                        <option value="">
                          Select Grade
                        </option>

                        <option value="1">
                          Grade 6
                        </option>

                        <option value="2">
                          Grade 7
                        </option>

                        <option value="3">
                          Grade 8
                        </option>

                        <option value="4">
                          Grade 9
                        </option>

                        <option value="5">
                          Grade 10
                        </option>

                        <option value="6">
                          Grade 11
                        </option>

                      </select>

                    </div>

                  </div>

                  {/* Language */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-purple-900">
                      Language
                    </label>

                    <div className="flex h-12 items-center rounded-xl border border-purple-100 bg-white px-4 transition-all focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-600/10">

                      <select
                        name="language"
                        value={form.language}
                        onChange={handleChange}
                        className="w-full bg-transparent text-sm text-purple-950 outline-none"
                      >

                        <option value="ENGLISH">
                          English
                        </option>

                        <option value="SINHALA">
                          Sinhala
                        </option>

                      </select>

                    </div>

                  </div>

                </div>

                {/* ROLE */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-purple-900">
                    Register As
                  </label>

                  <div className="grid grid-cols-2 gap-3">

                    {/* Student */}

                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-all ${
                        form.role === "STUDENT"
                          ? "border-purple-600 bg-purple-50 ring-2 ring-purple-600/10"
                          : "border-purple-100 bg-white hover:border-purple-300"
                      }`}
                    >

                      <input
                        type="radio"
                        name="role"
                        value="STUDENT"
                        checked={form.role === "STUDENT"}
                        onChange={handleChange}
                        className="radio radio-sm checked:bg-purple-700"
                      />

                      <div>

                        <p className="text-sm font-bold text-purple-900">
                          Student
                        </p>

                        <p className="text-xs text-gray-400">
                          Learn Mathematics
                        </p>

                      </div>

                    </label>

                    {/* Teacher */}

                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-all ${
                        form.role === "TEACHER"
                          ? "border-purple-600 bg-purple-50 ring-2 ring-purple-600/10"
                          : "border-purple-100 bg-white hover:border-purple-300"
                      }`}
                    >

                      <input
                        type="radio"
                        name="role"
                        value="TEACHER"
                        checked={form.role === "TEACHER"}
                        onChange={handleChange}
                        className="radio radio-sm checked:bg-purple-700"
                      />

                      <div>

                        <p className="text-sm font-bold text-purple-900">
                          Teacher
                        </p>

                        <p className="text-xs text-gray-400">
                          Teach Mathematics
                        </p>

                      </div>

                    </label>

                  </div>

                </div>

                {/* INFO */}

                <div className="flex items-start gap-2 rounded-xl bg-purple-50 px-3 py-3">

                  <FiCheckCircle className="mt-0.5 shrink-0 text-purple-600" />

                  <p className="text-xs leading-5 text-purple-600">
                    You can register as either a Student or Teacher.
                    Your selected role will be used for your account.
                  </p>

                </div>

                {/* REGISTER BUTTON */}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn h-12 min-h-12 w-full rounded-xl border-0 bg-purple-700 px-6 text-sm font-bold text-white shadow-lg shadow-purple-700/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
                >

                  {loading ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Creating Account...
                    </>
                  ) : (
                    "Create Account"
                  )}

                </button>

              </form>

              {/* LOGIN LINK */}

              <div className="mt-6 text-center">

                <p className="text-sm text-gray-500">

                  Already have an account?{" "}

                  <Link
                    to="/login"
                    className="font-bold text-purple-700 transition-colors hover:text-purple-900 hover:underline"
                  >
                    Login
                  </Link>

                </p>

              </div>

            </div>

          </div>

          {/* =================================================
              RIGHT SIDE - IMAGE
          ================================================== */}

          <div className="flex flex-col items-center justify-center lg:items-end">

            <div className="w-full max-w-2xl">

              <img
                src={registerImage}
                alt="Students learning mathematics"
                className="h-auto w-full object-contain"
              />

            </div>

            <div className="mt-3 text-center lg:text-right">

              <h2 className="text-2xl font-extrabold text-purple-800">
                Learn. Practice. Improve.
              </h2>

              <p className="mt-1 text-sm font-medium text-gray-500">
                Your personalized mathematics learning journey starts here.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Register;