import {
  FiBookOpen,
  FiClipboard,
  FiUsers,
  FiTrendingUp,
  FiPlus,
  FiArrowRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const TeacherDashboard = () => {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
        <p className="mt-1 text-base-content/60">
          Manage lessons, quizzes, and monitor student progress.
        </p>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card bg-primary text-primary-content shadow">
          <div className="card-body">
            <FiBookOpen className="text-3xl" />
            <h2 className="font-semibold">Total Lessons</h2>
            <p className="text-3xl font-bold">24</p>
          </div>
        </div>

        <div className="card bg-secondary text-secondary-content shadow">
          <div className="card-body">
            <FiClipboard className="text-3xl" />
            <h2 className="font-semibold">Total Quizzes</h2>
            <p className="text-3xl font-bold">18</p>
          </div>
        </div>

        <div className="card bg-accent text-accent-content shadow">
          <div className="card-body">
            <FiUsers className="text-3xl" />
            <h2 className="font-semibold">Students</h2>
            <p className="text-3xl font-bold">120</p>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow">
          <div className="card-body">
            <FiTrendingUp className="text-3xl text-primary" />
            <h2 className="font-semibold">Average Score</h2>
            <p className="text-3xl font-bold">68%</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="mb-4 text-xl font-bold">Quick Actions</h2>

        <div className="grid gap-4 md:grid-cols-3">
          <Link
            to="/teacher/lessons/create"
            className="card border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="card-body">
              <FiPlus className="text-3xl text-primary" />
              <h3 className="card-title">Create Lesson</h3>
              <p className="text-sm text-base-content/60">
                Add a new mathematics lesson.
              </p>
              <span className="mt-2 flex items-center gap-2 text-primary">
                Create <FiArrowRight />
              </span>
            </div>
          </Link>

          <Link
            to="/teacher/quizzes/create"
            className="card border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="card-body">
              <FiClipboard className="text-3xl text-primary" />
              <h3 className="card-title">Create Quiz</h3>
              <p className="text-sm text-base-content/60">
                Create questions and quizzes.
              </p>
              <span className="mt-2 flex items-center gap-2 text-primary">
                Create <FiArrowRight />
              </span>
            </div>
          </Link>

          <Link
            to="/teacher/students"
            className="card border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="card-body">
              <FiUsers className="text-3xl text-primary" />
              <h3 className="card-title">Student Records</h3>
              <p className="text-sm text-base-content/60">
                View student performance.
              </p>
              <span className="mt-2 flex items-center gap-2 text-primary">
                View Students <FiArrowRight />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;