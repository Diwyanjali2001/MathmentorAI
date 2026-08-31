import {
  FiBookOpen,
  FiClock,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const LessonCard = ({ lesson }) => {
  return (
    <div className="group card overflow-hidden border border-base-300 bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl">
      <div className="card-body p-6">

        {/* Top Section */}
        <div className="flex items-start justify-between">
          <div
            className="
              flex h-12 w-12 items-center justify-center
              rounded-2xl
              bg-gradient-to-br from-purple-100 to-violet-100
              transition-transform duration-300
              group-hover:scale-105
            "
          >
            <FiBookOpen className="text-xl text-purple-600" />
          </div>

          {lesson?.completed && (
            <div className="flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-xs font-semibold text-success">
              <FiCheckCircle className="text-sm" />
              Completed
            </div>
          )}
        </div>

        {/* Lesson Title */}
        <h2 className="card-title mt-5 text-lg font-bold">
          {lesson?.title || "Mathematics Lesson"}
        </h2>

        {/* Description */}
        <p className="mt-1 line-clamp-2 text-sm leading-6 text-base-content/60">
          {lesson?.description ||
            "Learn mathematics concepts step by step."}
        </p>

        {/* Lesson Info */}
        <div className="mt-4 flex items-center gap-4 text-sm text-base-content/60">
          <span className="rounded-lg bg-base-200 px-3 py-1.5 font-medium">
            Grade {lesson?.grade || "6"}
          </span>

          <span className="flex items-center gap-1.5">
            <FiClock className="text-purple-500" />
            {lesson?.duration || 30} min
          </span>
        </div>

        {/* Button */}
        <div className="card-actions mt-5">
          <Link
            to={`/student/lessons/${lesson?.id || 1}`}
            className="
              btn w-full
              border-0
              bg-gradient-to-r from-purple-600 to-violet-600
              text-white
              shadow-md
              transition-all duration-300
              hover:from-purple-700
              hover:to-violet-700
              hover:shadow-lg
            "
          >
            <span>
              {lesson?.completed
                ? "Review Lesson"
                : "Start Lesson"}
            </span>

            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default LessonCard;