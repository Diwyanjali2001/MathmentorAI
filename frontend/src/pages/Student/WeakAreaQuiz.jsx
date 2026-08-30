import { FiTrendingUp } from "react-icons/fi";

const Progress = () => {
  return (
    <div className="p-6">

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          My Progress
        </h1>

        <p className="text-base-content/60">
          Track your mathematics learning performance.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <FiTrendingUp className="text-3xl text-primary" />
            <h2 className="card-title">Overall Score</h2>
            <p className="text-4xl font-bold text-primary">
              72%
            </p>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Lessons Completed</h2>
            <p className="text-4xl font-bold">12</p>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Quizzes Completed</h2>
            <p className="text-4xl font-bold">8</p>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Progress;