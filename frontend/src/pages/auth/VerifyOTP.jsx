import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiShield, FiMail } from "react-icons/fi";
import { toast } from "react-hot-toast";
import authService from "../../services/authService";

const VerifyOTP = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState(localStorage.getItem("pendingVerificationEmail") || "");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const verify = async (e) => {
    e.preventDefault();
    if (!email.trim() || !/^\d{6}$/.test(otp)) return toast.error("Enter your email and 6-digit OTP.");
    try {
      setLoading(true);
      await authService.verifyOTP({ email: email.trim().toLowerCase(), otp });
      localStorage.removeItem("pendingVerificationEmail");
      toast.success("Email verified successfully. You can now login.");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(String(error?.response?.data?.message || error?.response?.data || "Invalid or expired OTP."));
    } finally { setLoading(false); }
  };

  const resend = async () => {
    if (!email.trim()) return toast.error("Enter your email first.");
    try {
      setResending(true);
      await authService.resendOTP({ email: email.trim().toLowerCase() });
      toast.success("A new OTP has been sent.");
    } catch (error) {
      toast.error(String(error?.response?.data?.message || error?.response?.data || "Unable to resend OTP."));
    } finally { setResending(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 px-4 py-10">
      <div className="mx-auto max-w-md rounded-3xl border border-violet-100 bg-white p-8 shadow-xl shadow-violet-100/50">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700"><FiShield /></div>
          <h1 className="mt-4 text-3xl font-black">Verify your email</h1>
          <p className="mt-2 text-sm text-slate-500">Enter the OTP sent after registration.</p>
        </div>
        <form onSubmit={verify} className="mt-7 space-y-4">
          <div className="input input-bordered flex items-center gap-2 border-violet-100"><FiMail className="text-slate-400" /><input type="email" className="grow" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          <input className="input input-bordered w-full border-violet-100 text-center text-2xl font-bold tracking-[0.5em]" inputMode="numeric" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} placeholder="000000" required />
          <button disabled={loading} className="btn w-full border-0 bg-violet-700 text-white hover:bg-violet-800">{loading && <span className="loading loading-spinner loading-sm" />} Verify Email</button>
        </form>
        <button onClick={resend} disabled={resending} className="btn btn-ghost mt-3 w-full text-violet-700">{resending && <span className="loading loading-spinner loading-xs" />} Resend OTP</button>
        <p className="mt-5 text-center text-sm"><Link to="/login" className="font-semibold text-violet-700">Back to Login</Link></p>
      </div>
    </div>
  );
};

export default VerifyOTP;
