import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiShield } from "react-icons/fi";
import { toast } from "react-hot-toast";
import authService from "../../services/authService";

const VerifyResetOTP = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState(localStorage.getItem("pendingResetEmail") || "");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !/^\d{6}$/.test(otp)) return toast.error("Enter your email and 6-digit OTP.");
    try {
      setLoading(true);
      await authService.verifyResetOTP({ email: email.trim().toLowerCase(), otp });
      localStorage.setItem("pendingResetOtp", otp);
      toast.success("OTP verified.");
      navigate("/reset-password");
    } catch (error) {
      toast.error(String(error?.response?.data?.message || error?.response?.data || "Invalid or expired OTP."));
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 px-4 py-10">
      <div className="mx-auto max-w-md rounded-3xl border border-violet-100 bg-white p-8 shadow-xl shadow-violet-100/50">
        <div className="text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700"><FiShield /></div><h1 className="mt-4 text-3xl font-black">Verify reset OTP</h1><p className="mt-2 text-sm text-slate-500">Confirm the OTP before setting a new password.</p></div>
        <form onSubmit={submit} className="mt-7 space-y-4">
          <input type="email" className="input input-bordered w-full border-violet-100" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
          <input className="input input-bordered w-full border-violet-100 text-center text-2xl font-bold tracking-[0.5em]" inputMode="numeric" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} placeholder="000000" required />
          <button disabled={loading} className="btn w-full border-0 bg-violet-700 text-white hover:bg-violet-800">{loading && <span className="loading loading-spinner loading-sm" />} Verify OTP</button>
        </form>
      </div>
    </div>
  );
};

export default VerifyResetOTP;
