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
    <div className="w-full">
      <div className="mb-2 flex justify-between text-sm">
        <span className="font-medium">
          Question {currentQuestion + 1} of {totalQuestions}
        </span>

        <span className="font-semibold text-primary">
          {percentage}%
        </span>
      </div>

      <progress
        className="progress progress-primary w-full"
        value={percentage}
        max="100"
      ></progress>
    </div>
  );
};

export default QuizProgress;