import { FiShuffle, FiPlay } from "react-icons/fi";

const MixedQuizCard = ({ onStart }) => {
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

        {/* Icon */}
        <div className="flex items-center justify-between">
          <div
            className="
              flex h-12 w-12 items-center justify-center
              rounded-xl
              bg-gradient-to-br from-purple-600 to-violet-600
              text-white
              shadow-md
            "
          >
            <FiShuffle className="text-xl" />
          </div>

          <span className="badge border-purple-200 bg-purple-100 text-purple-700">
            Practice
          </span>
        </div>

        {/* Title */}
        <h2 className="card-title mt-4 text-xl text-gray-800">
          Mixed Quiz
        </h2>

        {/* Description */}
        <p className="text-sm leading-6 text-gray-600">
          Practice questions from different mathematics
          topics to test your overall knowledge.
        </p>

        {/* Small Info */}
        <div className="mt-3 flex items-center gap-2 text-xs text-purple-600">
          <FiShuffle />
          <span>Questions from multiple topics</span>
        </div>

        {/* Button */}
        <div className="card-actions mt-5">
          <button
            onClick={onStart}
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
            <FiPlay />
            Start Mixed Quiz
          </button>
        </div>

      </div>
    </div>
  );
};

export default MixedQuizCard;