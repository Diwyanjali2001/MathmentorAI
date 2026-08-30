import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiLogIn } from "react-icons/fi";
import { toast } from "react-hot-toast";
import authStore from "../../store/authStore";

const Login = () => {
  const navigate = useNavigate();
  const login = authStore((s) => s.login);
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (localStorage.getItem("token") && user?.role) {
      navigate(user.role === "TEACHER" ? "/teacher/dashboard" : "/student/dashboard", { replace: true });
    }
  }, [navigate]);

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await login({ email: form.email.trim().toLowerCase(), password: form.password });
      const role = String(response?.user?.role || response?.role || "STUDENT").toUpperCase();
      toast.success(response?.message || "Login successful!");
      navigate(role === "TEACHER" ? "/teacher/dashboard" : "/student/dashboard", { replace: true });
    } catch (error) {
      toast.error(String(error?.response?.data?.message || error?.response?.data || error?.message || "Login failed."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 px-4 py-10">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-5xl items-center gap-10 lg:grid-cols-2">
        <div className="hidden lg:block">
          <span className="badge badge-primary badge-outline">AI-Powered Mathematics</span>
          <h1 className="mt-5 text-5xl font-black leading-tight text-slate-900">Welcome back to Math Mentor.</h1>
          <p className="mt-5 text-lg leading-8 text-slate-500">Continue lessons, take quizzes and get step-by-step help from your AI Tutor.</p>
        </div>

        <div className="rounded-3xl border border-violet-100 bg-white p-8 shadow-xl shadow-violet-100/50 sm:p-10">
          <div className="mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-700"><FiLogIn /></div>
            <h2 className="mt-4 text-3xl font-black text-slate-900">Login to your account</h2>
            <p className="mt-1 text-sm text-slate-500">Use your registered email and password.</p>
          </div>

          <form onSubmit={submit} className="space-y-5">
            <label className="form-control">
              <span className="mb-1 text-sm font-semibold text-slate-700">Email</span>
              <div className="input input-bordered flex items-center gap-2 border-violet-100"><FiMail className="text-slate-400" /><input type="email" className="grow" name="email" value={form.email} onChange={change} required /></div>
            </label>

            <label className="form-control">
              <div className="mb-1 flex justify-between"><span className="text-sm font-semibold text-slate-700">Password</span><Link to="/forgot-password" className="text-xs font-semibold text-violet-700">Forgot password?</Link></div>
              <div className="input input-bordered flex items-center gap-2 border-violet-100"><FiLock className="text-slate-400" /><input type="password" className="grow" name="password" value={form.password} onChange={change} required /></div>
            </label>

            <button disabled={loading} className="btn w-full border-0 bg-violet-700 text-white hover:bg-violet-800">{loading && <span className="loading loading-spinner loading-sm" />} Login</button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">Don't have an account? <Link to="/register" className="font-bold text-violet-700">Create one</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
