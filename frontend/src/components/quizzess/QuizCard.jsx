import {
  FiClock,
  FiHelpCircle,
  FiPlayCircle,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const QuizCard = ({ quiz }) => {
  return (
    <div
      className="
        card
        overflow-hidden
        border border-purple-200
        bg-gradient-to-br from-purple-50 via-white to-violet-50
        shadow-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:border-purple-300
        hover:shadow-lg
      "
    >
      <div className="card-body">

        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div
            className="
              flex h-11 w-11 shrink-0 items-center justify-center
              rounded-xl
              bg-gradient-to-br from-purple-600 to-violet-600
              text-white
              shadow-md
            "
          >
            <FiHelpCircle className="text-xl" />
          </div>

          <span
            className="
              rounded-full
              border border-purple-200
              bg-purple-100
              px-3 py-1
              text-xs font-semibold
              capitalize
              text-purple-700
            "
          >
            {quiz?.difficulty || "Medium"}
          </span>
        </div>

        {/* Title */}
        <h2 className="card-title mt-4 text-xl text-gray-800">
          {quiz?.title || "Mathematics Quiz"}
        </h2>

        {/* Description */}
        <p className="text-sm leading-6 text-gray-600">
          {quiz?.description ||
            "Test your mathematics knowledge."}
        </p>

        {/* Quiz Details */}
        <div className="mt-4 flex flex-wrap gap-3">

          <div
            className="
              flex items-center gap-2
              rounded-lg
              bg-purple-100
              px-3 py-2
              text-xs font-medium
              text-purple-700
            "
          >
            <FiHelpCircle />
            <span>
              {quiz?.questionCount || 10} Questions
            </span>
          </div>

          <div
            className="
              flex items-center gap-2
              rounded-lg
              bg-violet-100
              px-3 py-2
              text-xs font-medium
              text-violet-700
            "
          >
            <FiClock />
            <span>
              {quiz?.duration || 15} min
            </span>
          </div>

        </div>

        {/* Start Button */}
        <div className="card-actions mt-5">
          <Link
            to={`/student/quizzes/${quiz?.id || 1}`}
            className="
              btn
              w-full
              gap-2
              border-0
              bg-gradient-to-r from-purple-600 to-violet-600
              text-white
              shadow-md
              hover:from-purple-700
              hover:to-violet-700
            "
          >
            <FiPlayCircle className="text-lg" />
            Start Quiz
          </Link>
        </div>

      </div>
    </div>
  );
};

export default QuizCard;