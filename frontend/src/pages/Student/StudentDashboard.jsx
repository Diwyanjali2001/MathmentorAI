import { Link } from "react-router-dom";
import {
  FiBookOpen,
  FiClipboard,
  FiTrendingUp,
  FiTarget,
  FiCpu,
  FiArrowRight,
  FiCheckCircle,
} from "react-icons/fi";

const StudentDashboard = () => {
  return (
    <div className="min-h-full bg-gradient-to-br from-purple-50 via-white to-violet-50 p-4 sm:p-6 lg:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100">
            <FiBookOpen className="text-xl text-purple-700" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-purple-900 sm:text-3xl">
              Welcome to MathMentor
            </h1>

            <p className="mt-1 text-sm text-gray-500 sm:text-base">
              Continue your mathematics learning journey.
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          SUMMARY CARDS
      ====================================================== */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* Lessons */}
        <div className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Lessons
              </p>

              <h2 className="mt-2 text-3xl font-bold text-purple-800">
                12
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Available lessons
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 transition group-hover:bg-purple-200">
              <FiBookOpen className="text-xl text-purple-700" />
            </div>
          </div>
        </div>

        {/* Quizzes */}
        <div className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Quizzes
              </p>

              <h2 className="mt-2 text-3xl font-bold text-purple-800">
                8
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Completed quizzes
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 transition group-hover:bg-purple-200">
              <FiClipboard className="text-xl text-purple-700" />
            </div>
          </div>
        </div>

        {/* Average Score */}
        <div className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Average Score
              </p>

              <h2 className="mt-2 text-3xl font-bold text-purple-800">
                72%
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Overall performance
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 transition group-hover:bg-purple-200">
              <FiTrendingUp className="text-xl text-purple-700" />
            </div>
          </div>
        </div>

        {/* Weak Topics */}
        <div className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Weak Topics
              </p>

              <h2 className="mt-2 text-3xl font-bold text-purple-800">
                3
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Topics to improve
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 transition group-hover:bg-purple-200">
              <FiTarget className="text-xl text-purple-700" />
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          QUICK ACTIONS
      ====================================================== */}
      <div className="mt-10">

        <div className="mb-5">
          <h2 className="text-xl font-bold text-purple-900 sm:text-2xl">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Continue learning or get help with mathematics.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">

          {/* Continue Learning */}
          <Link
            to="/student/lessons"
            className="group rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
              <FiBookOpen className="text-2xl text-purple-700" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-purple-900">
              Continue Learning
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Continue with your mathematics lessons and improve your knowledge.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-700 px-4 py-2.5 text-sm font-semibold text-white transition group-hover:bg-purple-800">
              View Lessons
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </Link>

          {/* Take Quiz */}
          <Link
            to="/student/quizzes"
            className="group rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
              <FiClipboard className="text-2xl text-purple-700" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-purple-900">
              Take a Quiz
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Test your mathematics knowledge and check your understanding.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-700 px-4 py-2.5 text-sm font-semibold text-white transition group-hover:bg-purple-800">
              Start Quiz
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </Link>

          {/* AI Tutor */}
          <Link
            to="/student/ai-tutor"
            className="group rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
              <FiCpu className="text-2xl text-purple-700" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-purple-900">
              Ask AI Tutor
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Get step-by-step guidance when you need help with mathematics.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-700 px-4 py-2.5 text-sm font-semibold text-white transition group-hover:bg-purple-800">
              Ask Tutor
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      </div>

      {/* =====================================================
          OVERALL PROGRESS
      ====================================================== */}
      <div className="mt-10 rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-100">
                <FiTrendingUp className="text-purple-700" />
              </div>

              <h2 className="text-xl font-bold text-purple-900">
                Overall Progress
              </h2>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Your current mathematics learning progress.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <FiCheckCircle className="text-lg text-purple-600" />

            <span className="text-2xl font-bold text-purple-700">
              72%
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="h-3 w-full overflow-hidden rounded-full bg-purple-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-purple-500 to-purple-700 transition-all duration-700"
              style={{ width: "72%" }}
            />
          </div>

          <div className="mt-2 flex justify-between text-xs text-gray-400">
            <span>Learning Progress</span>
            <span>72 / 100</span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default StudentDashboard;