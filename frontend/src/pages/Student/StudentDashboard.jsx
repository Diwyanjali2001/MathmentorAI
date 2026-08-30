import { Link } from "react-router-dom";
import {
  FiBookOpen,
  FiClipboard,
  FiTrendingUp,
  FiTarget,
  FiCpu,
  FiArrowRight,
} from "react-icons/fi";

const StudentDashboard = () => {
  return (
    <div className="space-y-6 p-6">

      <div>
        <h1 className="text-3xl font-bold">Welcome to MathMentor</h1>
        <p className="mt-1 text-base-content/60">
          Continue your mathematics learning journey.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <div className="card bg-primary text-primary-content shadow">
          <div className="card-body">
            <FiBookOpen className="text-3xl" />
            <h2 className="text-lg font-semibold">Lessons</h2>
            <p className="text-3xl font-bold">12</p>
          </div>
        </div>

        <div className="card bg-secondary text-secondary-content shadow">
          <div className="card-body">
            <FiClipboard className="text-3xl" />
            <h2 className="text-lg font-semibold">Quizzes</h2>
            <p className="text-3xl font-bold">8</p>
          </div>
        </div>

        <div className="card bg-accent text-accent-content shadow">
          <div className="card-body">
            <FiTrendingUp className="text-3xl" />
            <h2 className="text-lg font-semibold">Average Score</h2>
            <p className="text-3xl font-bold">72%</p>
          </div>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow">
          <div className="card-body">
            <FiTarget className="text-3xl text-primary" />
            <h2 className="text-lg font-semibold">Weak Topics</h2>
            <p className="text-3xl font-bold">3</p>
          </div>
        </div>

      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="mb-4 text-xl font-bold">Quick Actions</h2>

        <div className="grid gap-4 md:grid-cols-3">

          <Link
            to="/student/lessons"
            className="card border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="card-body">
              <FiBookOpen className="text-3xl text-primary" />
              <h3 className="card-title">Continue Learning</h3>
              <p className="text-sm text-base-content/60">
                Continue with your mathematics lessons.
              </p>
              <div className="mt-2 flex items-center gap-2 text-primary">
                View Lessons <FiArrowRight />
              </div>
            </div>
          </Link>

          <Link
            to="/student/quizzes"
            className="card border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="card-body">
              <FiClipboard className="text-3xl text-primary" />
              <h3 className="card-title">Take a Quiz</h3>
              <p className="text-sm text-base-content/60">
                Test your mathematics knowledge.
              </p>
              <div className="mt-2 flex items-center gap-2 text-primary">
                Start Quiz <FiArrowRight />
              </div>
            </div>
          </Link>

          <Link
            to="/student/ai-tutor"
            className="card border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="card-body">
              <FiCpu className="text-3xl text-primary" />
              <h3 className="card-title">Ask AI Tutor</h3>
              <p className="text-sm text-base-content/60">
                Get step-by-step help with mathematics.
              </p>
              <div className="mt-2 flex items-center gap-2 text-primary">
                Ask Tutor <FiArrowRight />
              </div>
            </div>
          </Link>

        </div>
      </div>

      {/* Progress */}
      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="card-title">Overall Progress</h2>
              <p className="text-sm text-base-content/60">
                Your current mathematics learning progress.
              </p>
            </div>

            <span className="text-xl font-bold text-primary">
              72%
            </span>
          </div>

          <progress
            className="progress progress-primary mt-4 w-full"
            value="72"
            max="100"
          />

        </div>
      </div>

    </div>
  );
};

export default StudentDashboard;