import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiLock, FiUserPlus } from "react-icons/fi";
import { toast } from "react-hot-toast";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    grade: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      // Backend connection will be added here.
      // Example:
      // await authService.register(form);

      console.log("Registration data:", form);

      toast.success(
        "Registration successful. Please verify your email."
      );

      navigate("/verify-otp");

    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200 px-6 py-10">

      <div className="w-full max-w-lg">

        <div className="card border border-base-300 bg-base-100 shadow-xl">
          <div className="card-body">

            <div className="mb-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-content">
                <FiUserPlus className="text-2xl" />
              </div>

              <h1 className="mt-4 text-2xl font-bold">
                Create Your Account
              </h1>

              <p className="mt-1 text-sm text-base-content/60">
                Join MathMentor and start learning
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              <div>
                <label className="label">
                  <span className="label-text font-medium">
                    Full Name
                  </span>
                </label>

                <label className="input input-bordered flex items-center gap-2">
                  <FiUser className="text-base-content/50" />

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="grow"
                    required
                  />
                </label>
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-medium">
                    Email
                  </span>
                </label>

                <label className="input input-bordered flex items-center gap-2">
                  <FiMail className="text-base-content/50" />

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="grow"
                    required
                  />
                </label>
              </div>

              <div>
                <label className="label">
                  <span className="label-text font-medium">
                    Grade
                  </span>
                </label>

                <select
                  name="grade"
                  value={form.grade}
                  onChange={handleChange}
                  className="select select-bordered w-full"
                  required
                >
                  <option value="">
                    Select Grade
                  </option>

                  {[6, 7, 8, 9, 10, 11].map((grade) => (
                    <option key={grade} value={grade}>
                      Grade {grade}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 md:grid-cols-2">

                <label className="input input-bordered flex items-center gap-2">
                  <FiLock className="text-base-content/50" />

                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Password"
                    className="grow"
                    required
                  />
                </label>

                <label className="input input-bordered flex items-center gap-2">
                  <FiLock className="text-base-content/50" />

                  <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm Password"
                    className="grow"
                    required
                  />
                </label>

              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
              >
                {loading && (
                  <span className="loading loading-spinner loading-sm"></span>
                )}

                Create Account
              </button>

            </form>

            <p className="mt-3 text-center text-sm">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-primary hover:underline"
              >
                Login
              </Link>
            </p>

          </div>
        </div>

      </div>

    </div>
  );
};

export default Register;