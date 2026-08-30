import { Link } from "react-router-dom";
import { FiCheckCircle, FiArrowRight } from "react-icons/fi";

const QuizResult = () => {
  return (
    <div className="flex min-h-[70vh] items-center justify-center p-6">

      <div className="card w-full max-w-lg border border-base-300 bg-base-100 text-center shadow-xl">
        <div className="card-body">

          <FiCheckCircle className="mx-auto text-6xl text-success" />

          <h1 className="mt-4 text-3xl font-bold">
            Quiz Completed!
          </h1>

          <p className="mt-2 text-base-content/60">
            Here is your quiz performance.
          </p>

          <div className="my-6 text-6xl font-bold text-primary">
            80%
          </div>

          <div className="stats stats-vertical border border-base-300 shadow sm:stats-horizontal">
            <div className="stat">
              <div className="stat-title">Correct</div>
              <div className="stat-value text-success">8</div>
            </div>

            <div className="stat">
              <div className="stat-title">Wrong</div>
              <div className="stat-value text-error">2</div>
            </div>
          </div>

          <Link
            to="/student/quizzes"
            className="btn btn-primary mt-6 gap-2"
          >
            Back to Quizzes
            <FiArrowRight />
          </Link>

        </div>
      </div>

    </div>
  );
};

export default QuizResult;