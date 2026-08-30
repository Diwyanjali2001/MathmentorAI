import { FiClock, FiHelpCircle, FiPlayCircle } from "react-icons/fi";
import { Link } from "react-router-dom";

const QuizCard = ({ quiz }) => {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="card-body">

        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
            <FiHelpCircle className="text-xl text-primary" />
          </div>

          <div className="badge badge-outline">
            {quiz?.difficulty || "Medium"}
          </div>
        </div>

        <h2 className="card-title mt-3">
          {quiz?.title || "Mathematics Quiz"}
        </h2>

        <p className="text-sm text-base-content/60">
          {quiz?.description ||
            "Test your mathematics knowledge."}
        </p>

        <div className="mt-3 flex flex-wrap gap-4 text-sm text-base-content/60">
          <span className="flex items-center gap-1">
            <FiHelpCircle />
            {quiz?.questionCount || 10} Questions
          </span>

          <span className="flex items-center gap-1">
            <FiClock />
            {quiz?.duration || 15} min
          </span>
        </div>

        <div className="card-actions mt-4">
          <Link
            to={`/student/quizzes/${quiz?.id || 1}`}
            className="btn btn-primary w-full gap-2"
          >
            <FiPlayCircle />
            Start Quiz
          </Link>
        </div>

      </div>
    </div>
  );
};

export default QuizCard;