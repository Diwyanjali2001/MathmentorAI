import { useParams } from "react-router-dom";

const StudentProgress = () => {
  const { id } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Student Progress</h1>

      <p className="mt-1 text-base-content/60">
        Student ID: {id}
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Overall Score</h2>
            <p className="text-4xl font-bold text-primary">72%</p>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Lessons Completed</h2>
            <p className="text-4xl font-bold">15</p>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Quizzes Completed</h2>
            <p className="text-4xl font-bold">10</p>
          </div>
        </div>
      </div>

      <div className="card mt-6 border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body">
          <h2 className="card-title">Topic Performance</h2>

          {[
            ["Algebra", 75],
            ["Geometry", 60],
            ["Fractions", 45],
          ].map(([topic, score]) => (
            <div key={topic} className="mt-3">
              <div className="flex justify-between text-sm">
                <span>{topic}</span>
                <span>{score}%</span>
              </div>

              <progress
                className="progress progress-primary w-full"
                value={score}
                max="100"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentProgress;