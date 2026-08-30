import { Link } from "react-router-dom";
import { FiShuffle } from "react-icons/fi";

const MixedQuiz = () => {
  return (
    <div className="p-6">

      <div className="card mx-auto max-w-2xl border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body text-center">

          <FiShuffle className="mx-auto text-5xl text-primary" />

          <h1 className="text-3xl font-bold">
            Mixed Quiz
          </h1>

          <p className="text-base-content/60">
            Practice questions from different mathematics topics.
          </p>

          <Link
            to="/student/quiz/mixed/start"
            className="btn btn-primary mt-5"
          >
            Start Mixed Quiz
          </Link>

        </div>
      </div>

    </div>
  );
};

export default MixedQuiz;