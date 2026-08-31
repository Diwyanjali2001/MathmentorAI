import {
  FiAward,
  FiCheckCircle,
  FiXCircle,
  FiTarget,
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

  const getClassificationStyle = () => {
    const result = getClassification();

    if (result === "Weak") {
      return "border-error/20 bg-error/10 text-error";
    }

    if (result === "Medium") {
      return "border-warning/20 bg-warning/10 text-warning";
    }

    if (result === "Good") {
      return "border-info/20 bg-info/10 text-info";
    }

    return "border-purple-200 bg-purple-50 text-purple-700";
  };

  return (
    <div className="mx-auto w-full max-w-xl overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-xl">

      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-violet-600 px-6 py-8 text-center text-white">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/15 shadow-lg backdrop-blur-sm">
          <FiAward className="text-4xl" />
        </div>

        <h2 className="mt-4 text-2xl font-bold">
          Quiz Completed!
        </h2>

        <p className="mt-1 text-sm text-purple-100">
          Great job! Here is your quiz result.
        </p>

      </div>

      {/* Score */}
      <div className="px-6 py-7 text-center">

        <p className="text-sm font-medium text-gray-500">
          Your Score
        </p>

        <p className="mt-1 text-5xl font-bold text-purple-700">
          {percentage}%
        </p>

        <div
          className={`mx-auto mt-3 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${getClassificationStyle()}`}
        >
          <FiTarget />
          {getClassification()}
        </div>

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-3 px-6 pb-6">

        {/* Correct */}
        <div className="rounded-2xl border border-green-100 bg-green-50 p-4 text-center">

          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
            <FiCheckCircle className="text-xl text-green-600" />
          </div>

          <p className="mt-2 text-2xl font-bold text-green-700">
            {correct}
          </p>

          <p className="text-xs font-medium text-green-700/70">
            Correct
          </p>

        </div>

        {/* Incorrect */}
        <div className="rounded-2xl border border-red-100 bg-red-50 p-4 text-center">

          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
            <FiXCircle className="text-xl text-red-600" />
          </div>

          <p className="mt-2 text-2xl font-bold text-red-700">
            {incorrect}
          </p>

          <p className="text-xs font-medium text-red-700/70">
            Incorrect
          </p>

        </div>

        {/* Total */}
        <div className="rounded-2xl border border-purple-100 bg-purple-50 p-4 text-center">

          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
            <FiAward className="text-xl text-purple-600" />
          </div>

          <p className="mt-2 text-2xl font-bold text-purple-700">
            {total}
          </p>

          <p className="text-xs font-medium text-purple-700/70">
            Total
          </p>

        </div>

      </div>

      {/* Bottom message */}
      <div className="border-t border-purple-100 bg-purple-50/50 px-6 py-4 text-center">

        <p className="text-sm text-gray-600">
          Keep practicing to improve your mathematics skills.
        </p>

      </div>

    </div>
  );
};

export default QuizResultCard;