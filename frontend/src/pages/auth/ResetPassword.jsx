import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLock, FiCheckCircle } from "react-icons/fi";
import { toast } from "react-hot-toast";
import authService from "../../services/authService";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return toast.error("Password must be at least 6 characters.");
    if (form.password !== form.confirmPassword) return toast.error("Passwords do not match.");

    const email = localStorage.getItem("pendingResetEmail");
    const otp = localStorage.getItem("pendingResetOtp");
    if (!email || !otp) {
      toast.error("Reset session expired. Please request a new OTP.");
      return navigate("/forgot-password");
    }

    try {
      setLoading(true);
      await authService.resetPassword({ email, otp, newPassword: form.password, confirmPassword: form.confirmPassword });
      localStorage.removeItem("pendingResetEmail");
      localStorage.removeItem("pendingResetOtp");
      toast.success("Password reset successfully.");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(String(error?.response?.data?.message || error?.response?.data || "Unable to reset password."));
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 px-4 py-10">
      <div className="mx-auto max-w-md rounded-3xl border border-violet-100 bg-white p-8 shadow-xl shadow-violet-100/50">
        <div className="text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700"><FiCheckCircle /></div><h1 className="mt-4 text-3xl font-black">Reset password</h1><p className="mt-2 text-sm text-slate-500">Create a new password for your account.</p></div>
        <form onSubmit={submit} className="mt-7 space-y-4">
          {["password", "confirmPassword"].map((name) => (
            <div key={name} className="input input-bordered flex items-center gap-2 border-violet-100"><FiLock className="text-slate-400" /><input type="password" className="grow" name={name} value={form[name]} onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))} placeholder={name === "password" ? "New password" : "Confirm password"} required /></div>
          ))}
          <button disabled={loading} className="btn w-full border-0 bg-violet-700 text-white hover:bg-violet-800">{loading && <span className="loading loading-spinner loading-sm" />} Reset Password</button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
