import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiKey } from "react-icons/fi";
import { toast } from "react-hot-toast";
import authService from "../../services/authService";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const cleanEmail = email.trim().toLowerCase();
      await authService.forgotPassword({ email: cleanEmail });
      localStorage.setItem("pendingResetEmail", cleanEmail);
      toast.success("Reset OTP sent to your email.");
      navigate("/verify-reset-otp");
    } catch (error) {
      toast.error(String(error?.response?.data?.message || error?.response?.data || "Unable to send reset OTP."));
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 px-4 py-10">
      <div className="mx-auto max-w-md rounded-3xl border border-violet-100 bg-white p-8 shadow-xl shadow-violet-100/50">
        <div className="text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700"><FiKey /></div><h1 className="mt-4 text-3xl font-black">Forgot password?</h1><p className="mt-2 text-sm text-slate-500">We will send a reset OTP to your email.</p></div>
        <form onSubmit={submit} className="mt-7 space-y-4">
          <div className="input input-bordered flex items-center gap-2 border-violet-100"><FiMail className="text-slate-400" /><input type="email" className="grow" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          <button disabled={loading} className="btn w-full border-0 bg-violet-700 text-white hover:bg-violet-800">{loading && <span className="loading loading-spinner loading-sm" />} Send Reset OTP</button>
        </form>
        <p className="mt-5 text-center text-sm"><Link to="/login" className="font-semibold text-violet-700">Back to Login</Link></p>
      </div>
    </div>
  );
};

export default ForgotPassword;
