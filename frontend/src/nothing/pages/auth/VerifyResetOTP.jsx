import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiShield } from "react-icons/fi";
import { toast } from "react-hot-toast";

const VerifyResetOTP = () => {
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      // await authService.verifyResetOTP(otp);

      toast.success("OTP verified.");
      navigate("/reset-password");

    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Invalid or expired OTP."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200 px-6">

      <div className="card w-full max-w-md border border-base-300 bg-base-100 shadow-xl">
        <div className="card-body text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-content">
            <FiShield className="text-2xl" />
          </div>

          <h1 className="mt-4 text-2xl font-bold">
            Verify Reset OTP
          </h1>

          <p className="text-sm text-base-content/60">
            Enter the OTP sent to your email.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-5 space-y-4"
          >

            <input
              type="text"
              inputMode="numeric"
              maxLength="6"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, ""))
              }
              placeholder="000000"
              className="input input-bordered w-full text-center text-2xl tracking-[0.5em]"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading && (
                <span className="loading loading-spinner loading-sm"></span>
              )}

              Verify OTP
            </button>

          </form>

        </div>
      </div>

    </div>
  );
};

export default VerifyResetOTP;