import { FiBookOpen, FiClock, FiCheckCircle } from "react-icons/fi";
import { Link } from "react-router-dom";

const LessonCard = ({ lesson }) => {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="card-body">

        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
            <FiBookOpen className="text-xl text-primary" />
          </div>

          {lesson?.completed && (
            <div className="badge badge-success gap-1">
              <FiCheckCircle />
              Completed
            </div>
          )}
        </div>

        <h2 className="card-title mt-3">
          {lesson?.title || "Mathematics Lesson"}
        </h2>

        <p className="text-sm text-base-content/60">
          {lesson?.description ||
            "Learn mathematics concepts step by step."}
        </p>

        <div className="mt-3 flex items-center gap-4 text-sm text-base-content/60">
          <span>
            Grade {lesson?.grade || "6"}
          </span>

          <span className="flex items-center gap-1">
            <FiClock />
            {lesson?.duration || 30} min
          </span>
        </div>

        <div className="card-actions mt-4">
          <Link
            to={`/student/lessons/${lesson?.id || 1}`}
            className="btn btn-primary w-full"
          >
            {lesson?.completed ? "Review Lesson" : "Start Lesson"}
          </Link>
        </div>

      </div>
    </div>
  );
};

export default LessonCard;