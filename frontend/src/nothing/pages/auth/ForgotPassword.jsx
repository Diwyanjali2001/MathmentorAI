import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiKey } from "react-icons/fi";
import { toast } from "react-hot-toast";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // await authService.forgotPassword(email);

      toast.success("Reset OTP sent to your email.");
      navigate("/verify-reset-otp");

    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Unable to send reset OTP."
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
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-content">
              <FiKey className="text-2xl" />
            </div>

            <h1 className="mt-4 text-2xl font-bold">
              Forgot Password?
            </h1>

            <p className="mt-2 text-sm text-base-content/60">
              Enter your email and we will send you a reset OTP.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-5 space-y-4"
          >

            <label className="input input-bordered flex items-center gap-2">
              <FiMail className="text-base-content/50" />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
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

              Send Reset OTP
            </button>

          </form>

          <div className="mt-4 text-center">
            <Link
              to="/login"
              className="text-sm text-primary hover:underline"
            >
              Back to Login
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
};

export default ForgotPassword;