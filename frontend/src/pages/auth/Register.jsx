import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiLock, FiUserPlus } from "react-icons/fi";
import { toast } from "react-hot-toast";
import authService from "../../services/authService";
import gradeService from "../../services/gradeService";

const Register = () => {
  const navigate = useNavigate();
  const [grades, setGrades] = useState([]);
  const [loadingGrades, setLoadingGrades] = useState(true);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", password: "",
    confirmPassword: "", gradeId: "", language: "ENGLISH",
  });

  useEffect(() => {
    let active = true;
    gradeService.getAll()
      .then((data) => active && setGrades(Array.isArray(data) ? data : []))
      .catch(() => {
        // Fallback for the seeded Grade 6–11 records.
        active && setGrades([6, 7, 8, 9, 10, 11].map((n) => ({ id: n - 5, name: `Grade ${n}` })));
      })
      .finally(() => active && setLoadingGrades(false));
    return () => { active = false; };
  }, []);

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) return toast.error("Passwords do not match.");
    if (form.password.length < 6) return toast.error("Password must be at least 6 characters.");
    if (!form.gradeId) return toast.error("Please select your grade.");

    try {
      setLoading(true);
      await authService.register({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        gradeId: Number(form.gradeId),
        language: form.language,
      });
      localStorage.setItem("pendingVerificationEmail", form.email.trim().toLowerCase());
      toast.success("Account created. Check your email for the OTP.");
      navigate("/verify-otp");
    } catch (error) {
      toast.error(String(error?.response?.data?.message || error?.response?.data || error?.message || "Registration failed."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="grid min-h-[calc(100vh-5rem)] items-center gap-10 lg:grid-cols-2">
          <div className="hidden lg:block">
            <span className="badge badge-primary badge-outline">Math Mentor</span>
            <h1 className="mt-5 text-5xl font-black leading-tight text-slate-900">Start your personalized math journey.</h1>
            <p className="mt-5 text-lg leading-8 text-slate-500">Learn by grade, practise with quizzes, track progress and ask the AI Tutor when you get stuck.</p>
          </div>

          <div className="rounded-3xl border border-violet-100 bg-white p-7 shadow-xl shadow-violet-100/50 sm:p-9">
            <div className="mb-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-700"><FiUserPlus /></div>
              <h2 className="mt-4 text-3xl font-black text-slate-900">Create your account</h2>
              <p className="mt-1 text-sm text-slate-500">Join Math Mentor and start learning.</p>
            </div>

            <form onSubmit={submit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                {["firstName", "lastName"].map((name) => (
                  <label className="form-control" key={name}>
                    <span className="mb-1 text-sm font-semibold text-slate-700">{name === "firstName" ? "First name" : "Last name"}</span>
                    <div className="input input-bordered flex items-center gap-2 border-violet-100">
                      <FiUser className="text-slate-400" />
                      <input className="grow" name={name} value={form[name]} onChange={change} placeholder={name === "firstName" ? "Duni" : "Bandara"} required />
                    </div>
                  </label>
                ))}
              </div>

              <label className="form-control">
                <span className="mb-1 text-sm font-semibold text-slate-700">Email</span>
                <div className="input input-bordered flex items-center gap-2 border-violet-100">
                  <FiMail className="text-slate-400" />
                  <input type="email" className="grow" name="email" value={form.email} onChange={change} placeholder="you@example.com" required />
                </div>
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="form-control">
                  <span className="mb-1 text-sm font-semibold text-slate-700">Grade</span>
                  <select className="select select-bordered w-full border-violet-100" name="gradeId" value={form.gradeId} onChange={change} disabled={loadingGrades} required>
                    <option value="">{loadingGrades ? "Loading grades..." : "Select grade"}</option>
                    {grades.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                  </select>
                </label>

                <label className="form-control">
                  <span className="mb-1 text-sm font-semibold text-slate-700">Language</span>
                  <select className="select select-bordered w-full border-violet-100" name="language" value={form.language} onChange={change}>
                    <option value="ENGLISH">English</option>
                    <option value="SINHALA">Sinhala</option>
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {["password", "confirmPassword"].map((name) => (
                  <label className="form-control" key={name}>
                    <span className="mb-1 text-sm font-semibold text-slate-700">{name === "password" ? "Password" : "Confirm password"}</span>
                    <div className="input input-bordered flex items-center gap-2 border-violet-100">
                      <FiLock className="text-slate-400" />
                      <input type="password" className="grow" name={name} value={form[name]} onChange={change} required />
                    </div>
                  </label>
                ))}
              </div>

              <button disabled={loading || loadingGrades} className="btn w-full border-0 bg-violet-700 text-white hover:bg-violet-800">
                {loading && <span className="loading loading-spinner loading-sm" />} Create Account
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-bold text-violet-700">Login</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
