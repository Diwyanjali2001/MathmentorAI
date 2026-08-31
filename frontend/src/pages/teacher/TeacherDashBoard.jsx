import {
  FiBookOpen,
  FiClipboard,
  FiUsers,
  FiTrendingUp,
  FiPlus,
  FiArrowRight,
  FiBarChart2,
  FiCheckCircle,
} from "react-icons/fi";

import { Link } from "react-router-dom";

const TeacherDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50/50 to-purple-100/60 p-6 text-purple-950 sm:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

        <div>
          <p className="mb-1 text-sm font-semibold text-purple-600">
            Welcome back, Teacher
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-purple-900 sm:text-4xl">
            Teacher Dashboard
          </h1>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Manage lessons, quizzes, and monitor student progress.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-2 shadow-sm">
          <FiCheckCircle className="text-purple-600" />

          <span className="text-sm font-semibold text-purple-800">
            Teacher Portal
          </span>
        </div>

      </div>

      {/* =====================================================
          SUMMARY CARDS
      ====================================================== */}

      <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {/* Total Lessons */}

        <div className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

          <div className="flex items-center justify-between">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700 transition-all duration-300 group-hover:bg-purple-700 group-hover:text-white">
              <FiBookOpen className="text-2xl" />
            </div>

            <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-600">
              Lessons
            </span>

          </div>

          <div className="mt-5">

            <p className="text-sm font-medium text-gray-500">
              Total Lessons
            </p>

            <p className="mt-1 text-3xl font-extrabold text-purple-900">
              24
            </p>

            <p className="mt-2 text-xs text-gray-400">
              Mathematics lessons created
            </p>

          </div>

        </div>

        {/* Total Quizzes */}

        <div className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

          <div className="flex items-center justify-between">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700 transition-all duration-300 group-hover:bg-purple-700 group-hover:text-white">
              <FiClipboard className="text-2xl" />
            </div>

            <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-600">
              Quizzes
            </span>

          </div>

          <div className="mt-5">

            <p className="text-sm font-medium text-gray-500">
              Total Quizzes
            </p>

            <p className="mt-1 text-3xl font-extrabold text-purple-900">
              18
            </p>

            <p className="mt-2 text-xs text-gray-400">
              Assessments available
            </p>

          </div>

        </div>

        {/* Students */}

        <div className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

          <div className="flex items-center justify-between">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700 transition-all duration-300 group-hover:bg-purple-700 group-hover:text-white">
              <FiUsers className="text-2xl" />
            </div>

            <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-600">
              Students
            </span>

          </div>

          <div className="mt-5">

            <p className="text-sm font-medium text-gray-500">
              Students
            </p>

            <p className="mt-1 text-3xl font-extrabold text-purple-900">
              120
            </p>

            <p className="mt-2 text-xs text-gray-400">
              Students under your guidance
            </p>

          </div>

        </div>

        {/* Average Score */}

        <div className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

          <div className="flex items-center justify-between">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700 transition-all duration-300 group-hover:bg-purple-700 group-hover:text-white">
              <FiTrendingUp className="text-2xl" />
            </div>

            <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-600">
              Performance
            </span>

          </div>

          <div className="mt-5">

            <p className="text-sm font-medium text-gray-500">
              Average Score
            </p>

            <p className="mt-1 text-3xl font-extrabold text-purple-900">
              68%
            </p>

            <p className="mt-2 text-xs text-gray-400">
              Overall student performance
            </p>

          </div>

        </div>

      </div>

      {/* =====================================================
          LOWER SECTION
      ====================================================== */}

      <div className="grid gap-6 lg:grid-cols-3">

        {/* ===================================================
            QUICK ACTIONS
        ==================================================== */}

        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm lg:col-span-2">

          <div className="mb-6">

            <h2 className="text-xl font-extrabold text-purple-900">
              Quick Actions
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Quickly access the tools you need.
            </p>

          </div>

          <div className="grid gap-4 md:grid-cols-3">

            {/* Create Lesson */}

            <Link
              to="/teacher/lessons/create"
              className="group rounded-2xl border border-purple-100 bg-purple-50/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-white hover:shadow-lg"
            >

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-700 text-white shadow-md shadow-purple-700/20 transition-transform duration-300 group-hover:scale-105">
                <FiPlus className="text-xl" />
              </div>

              <h3 className="mt-5 font-bold text-purple-900">
                Create Lesson
              </h3>

              <p className="mt-2 text-sm leading-5 text-gray-500">
                Add a new mathematics lesson.
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-bold text-purple-700">
                Create
                <FiArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
              </div>

            </Link>

            {/* Create Quiz */}

            <Link
              to="/teacher/quizzes/create"
              className="group rounded-2xl border border-purple-100 bg-purple-50/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-white hover:shadow-lg"
            >

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-700 text-white shadow-md shadow-purple-700/20 transition-transform duration-300 group-hover:scale-105">
                <FiClipboard className="text-xl" />
              </div>

              <h3 className="mt-5 font-bold text-purple-900">
                Create Quiz
              </h3>

              <p className="mt-2 text-sm leading-5 text-gray-500">
                Create questions and quizzes.
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-bold text-purple-700">
                Create
                <FiArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
              </div>

            </Link>

            {/* Student Records */}

            <Link
              to="/teacher/students"
              className="group rounded-2xl border border-purple-100 bg-purple-50/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-white hover:shadow-lg"
            >

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-700 text-white shadow-md shadow-purple-700/20 transition-transform duration-300 group-hover:scale-105">
                <FiUsers className="text-xl" />
              </div>

              <h3 className="mt-5 font-bold text-purple-900">
                Student Records
              </h3>

              <p className="mt-2 text-sm leading-5 text-gray-500">
                View student performance.
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-bold text-purple-700">
                View Students
                <FiArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
              </div>

            </Link>

          </div>

        </div>

        {/* ===================================================
            PERFORMANCE OVERVIEW
        ==================================================== */}

        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-xl font-extrabold text-purple-900">
                Performance
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Student overview
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
              <FiBarChart2 className="text-xl" />
            </div>

          </div>

          {/* Score */}

          <div className="mt-8">

            <div className="flex items-end justify-between">

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Average Score
                </p>

                <p className="mt-1 text-4xl font-extrabold text-purple-900">
                  68%
                </p>
              </div>

              <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700">
                Good
              </span>

            </div>

            {/* Progress Bar */}

            <div className="mt-5 h-3 overflow-hidden rounded-full bg-purple-100">

              <div
                className="h-full rounded-full bg-purple-700 transition-all duration-700"
                style={{ width: "68%" }}
              />

            </div>

            <p className="mt-3 text-xs text-gray-400">
              Based on recent quiz performance
            </p>

          </div>

          {/* Statistics */}

          <div className="mt-7 grid grid-cols-2 gap-3">

            <div className="rounded-xl bg-purple-50 p-4">

              <p className="text-xs font-medium text-gray-500">
                Lessons
              </p>

              <p className="mt-1 text-xl font-extrabold text-purple-900">
                24
              </p>

            </div>

            <div className="rounded-xl bg-purple-50 p-4">

              <p className="text-xs font-medium text-gray-500">
                Quizzes
              </p>

              <p className="mt-1 text-xl font-extrabold text-purple-900">
                18
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          BOTTOM INFO
      ====================================================== */}

      <div className="mt-6 rounded-2xl border border-purple-100 bg-white px-5 py-4 shadow-sm">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
              <FiCheckCircle />
            </div>

            <div>
              <p className="text-sm font-bold text-purple-900">
                Keep your students on track
              </p>

              <p className="text-xs text-gray-500">
                Review student performance regularly to identify learning needs.
              </p>
            </div>

          </div>

          <Link
            to="/teacher/students"
            className="flex items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-purple-700/20 transition-all hover:bg-purple-800 hover:shadow-lg"
          >
            View Students
            <FiArrowRight />
          </Link>

        </div>

      </div>

    </div>
  );
};

export default TeacherDashboard;