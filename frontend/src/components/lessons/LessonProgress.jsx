import { FiCheckCircle } from "react-icons/fi";

const LessonProgress = ({
  completed = 0,
  total = 0,
}) => {
  const percentage =
    total > 0
      ? Math.round((completed / total) * 100)
      : 0;

  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body">

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FiCheckCircle className="text-primary" />

            <span className="font-semibold">
              Lesson Progress
            </span>
          </div>

          <span className="font-bold text-primary">
            {percentage}%
          </span>
        </div>

        <progress
          className="progress progress-primary mt-2 w-full"
          value={percentage}
          max="100"
        ></progress>

        <p className="text-sm text-base-content/60">
          {completed} of {total} lessons completed
        </p>

      </div>
    </div>
  );
};

export default LessonProgress;