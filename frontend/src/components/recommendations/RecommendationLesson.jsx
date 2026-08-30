import { FiBookOpen, FiClock, FiPlay } from "react-icons/fi";

const RecommendedLesson = ({
  lesson,
  onStart,
}) => {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body">

        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
            <FiBookOpen className="text-xl text-primary" />
          </div>

          <span className="badge badge-primary badge-outline">
            Recommended
          </span>
        </div>

        <h2 className="card-title mt-3">
          {lesson?.title || "Recommended Mathematics Lesson"}
        </h2>

        <p className="text-sm text-base-content/60">
          {lesson?.description ||
            "This lesson is recommended based on your learning progress."}
        </p>

        <div className="mt-3 flex gap-4 text-sm text-base-content/60">
          <span>
            Grade {lesson?.grade || "6"}
          </span>

          <span className="flex items-center gap-1">
            <FiClock />
            {lesson?.duration || 30} min
          </span>
        </div>

        <div className="card-actions mt-4">
          <button
            onClick={() => onStart?.(lesson)}
            className="btn btn-primary w-full gap-2"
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