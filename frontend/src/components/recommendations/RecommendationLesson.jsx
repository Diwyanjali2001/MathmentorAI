import { FiBookOpen, FiClock, FiPlay } from "react-icons/fi";

const RecommendedLesson = ({
  lesson,
  onStart,
}) => {
  return (
    <div className="card overflow-hidden border border-purple-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="card-body">

        {/* Top Section */}
        <div className="flex items-start justify-between gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50">
            <FiBookOpen className="text-xl text-purple-600" />
          </div>

          <span className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
            Recommended
          </span>

        </div>

        {/* Lesson Title */}
        <h2 className="card-title mt-3 text-gray-800">
          {lesson?.title || "Recommended Mathematics Lesson"}
        </h2>

        {/* Description */}
        <p className="text-sm leading-6 text-gray-500">
          {lesson?.description ||
            "This lesson is recommended based on your learning progress."}
        </p>

        {/* Lesson Information */}
        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-500">

          <span className="rounded-lg bg-gray-50 px-3 py-1.5">
            Grade {lesson?.grade || "6"}
          </span>

          <span className="flex items-center gap-1.5 rounded-lg bg-gray-50 px-3 py-1.5">
            <FiClock className="text-purple-500" />
            {lesson?.duration || 30} min
          </span>

        </div>

        {/* Start Button */}
        <div className="card-actions mt-4">

          <button
            onClick={() => onStart?.(lesson)}
            className="btn w-full gap-2 border-0 bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-md hover:from-purple-700 hover:to-violet-700"
          >
            <FiPlay />
            Start Lesson
          </button>

        </div>

      </div>
    </div>
  );
};

export default RecommendedLesson;