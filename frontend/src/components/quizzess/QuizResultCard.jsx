import {
  FiAward,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";

const QuizResultCard = ({
  score = 0,
  total = 0,
  correct = 0,
  incorrect = 0,
  classification,
}) => {
  const percentage =
    total > 0 ? Math.round((score / total) * 100) : 0;

  const getClassification = () => {
    if (classification) return classification;

    if (percentage < 50) return "Weak";
    if (percentage < 60) return "Medium";
    if (percentage < 70) return "Good";

    return "Excellent";
  };

  return (
    <div className="card mx-auto w-full max-w-xl border border-base-300 bg-base-100 shadow-xl">
      <div className="card-body items-center text-center">

        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <FiAward className="text-4xl text-primary" />
        </div>

        <h2 className="mt-3 text-2xl font-bold">
          Quiz Completed!
        </h2>

        <div className="my-4">
          <p className="text-5xl font-bold text-primary">
            {percentage}%
          </p>

          <p className="mt-1 text-base-content/60">
            {getClassification()}
          </p>
        </div>

        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3">

          <div className="rounded-xl bg-base-200 p-4">
            <FiCheckCircle className="mx-auto text-xl text-success" />
            <p className="mt-1 text-2xl font-bold">
              {correct}
            </p>
            <p className="text-xs text-base-content/60">
              Correct
            </p>
          </div>

          <div className="rounded-xl bg-base-200 p-4">
            <FiXCircle className="mx-auto text-xl text-error" />
            <p className="mt-1 text-2xl font-bold">
              {incorrect}
            </p>
            <p className="text-xs text-base-content/60">
              Incorrect
            </p>
          </div>

          <div className="rounded-xl bg-base-200 p-4">
            <p className="text-2xl font-bold">
              {total}
            </p>
            <p className="text-xs text-base-content/60">
              Total
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default QuizResultCard;