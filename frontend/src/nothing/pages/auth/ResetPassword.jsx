import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLock, FiCheckCircle } from "react-icons/fi";
import { toast } from "react-hot-toast";

const ResetPassword = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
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

      // await authService.resetPassword(form.password);

      toast.success("Password reset successfully!");
      navigate("/login");

    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Unable to reset password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200 px-6">

      <div className="card w-full max-w-md border border-base-300 bg-base-100 shadow-xl">
        <div className="card-body">

          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success text-success-content">
              <FiCheckCircle className="text-2xl" />
            </div>

            <h1 className="mt-4 text-2xl font-bold">
              Reset Password
            </h1>

            <p className="mt-2 text-sm text-base-content/60">
              Create a new password for your account.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-5 space-y-4"
          >

            <label className="input input-bordered flex items-center gap-2">
              <FiLock className="text-base-content/50" />

              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="New Password"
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
                placeholder="Confirm New Password"
                className="grow"
                required
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading && (
                <span className="loading loading-spinner loading-sm"></span>
              )}

              Reset Password
            </button>

          </form>

        </div>
      </div>

    </div>
  );
};

export default ResetPassword;