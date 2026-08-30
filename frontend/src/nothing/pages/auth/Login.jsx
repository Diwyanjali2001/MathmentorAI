import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiLogIn } from "react-icons/fi";
import { toast } from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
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

    try {
      setLoading(true);

      // Backend API connection will be added here.
      // Example:
      // const response = await authService.login(form);

      console.log("Login data:", form);

      toast.success("Login successful!");

      // Temporary navigation
      // Replace with actual role-based navigation
      navigate("/student/dashboard");

    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200 px-6 py-12">

      <div className="w-full max-w-md">

        <div className="card border border-base-300 bg-base-100 shadow-xl">
          <div className="card-body">

            <div className="mb-5 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-content">
                <FiLogIn className="text-2xl" />
              </div>

              <h1 className="mt-4 text-2xl font-bold">
                Welcome Back
              </h1>

              <p className="mt-1 text-sm text-base-content/60">
                Login to your MathMentor account
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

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
                    Password
                  </span>
                </label>

                <label className="input input-bordered flex items-center gap-2">
                  <FiLock className="text-base-content/50" />

                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="grow"
                    required
                  />
                </label>
              </div>

              <div className="text-right">
                <Link
                  to="/forgot-password"
                  className="text-sm text-primary hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
              >
                {loading && (
                  <span className="loading loading-spinner loading-sm"></span>
                )}

                Login
              </button>

            </form>

            <div className="divider">OR</div>

            <p className="text-center text-sm">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-primary hover:underline"
              >
                Register
              </Link>
            </p>

          </div>
        </div>

      </div>

    </div>
  );
};

export default Login;