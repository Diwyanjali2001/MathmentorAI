const QuizProgress = ({
  currentQuestion = 0,
  totalQuestions = 0,
}) => {
  const percentage =
    totalQuestions > 0
      ? Math.round(
          ((currentQuestion + 1) / totalQuestions) * 100
        )
      : 0;

  return (
    <div className="w-full rounded-2xl border border-purple-100 bg-white p-4 shadow-sm">

      {/* Header */}
      <div className="mb-3 flex items-center justify-between gap-3">

        <div>
          <p className="text-sm font-semibold text-gray-800">
            Question {currentQuestion + 1} of {totalQuestions}
          </p>

          <p className="mt-0.5 text-xs text-gray-500">
            Keep going, you're doing great!
          </p>
        </div>

        <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-bold text-purple-700">
          {percentage}%
        </span>

      </div>

      {/* Progress Bar */}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-purple-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-purple-600 to-violet-600 transition-all duration-500"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>

    </div>
  );
};

export default QuizProgress;