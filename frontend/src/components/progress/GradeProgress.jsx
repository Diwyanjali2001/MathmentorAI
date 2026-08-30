import { FiBookOpen, FiCheckCircle } from "react-icons/fi";

const GradeProgress = ({
  grade = "6",
  progress = 0,
  lessonsCompleted = 0,
  totalLessons = 0,
}) => {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
              <FiBookOpen className="text-xl text-primary" />
            </div>

            <div>
              <h2 className="font-bold">
                Grade {grade}
              </h2>

              <p className="text-xs text-base-content/60">
                Mathematics
              </p>
            </div>
          </div>

          <span className="text-xl font-bold text-primary">
            {progress}%
          </span>

        </div>

        <progress
          className="progress progress-primary mt-4 w-full"
          value={progress}
          max="100"
        ></progress>

        <div className="mt-3 flex justify-between text-sm text-base-content/60">

          <span>
            {lessonsCompleted} / {totalLessons} lessons
          </span>

          {progress >= 100 && (
            <span className="flex items-center gap-1 text-success">
              <FiCheckCircle />
              Completed
            </span>
          )}

        </div>

      </div>
    </div>
  );
};

export default GradeProgress;