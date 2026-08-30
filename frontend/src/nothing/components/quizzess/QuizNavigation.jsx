import { FiArrowLeft, FiArrowRight, FiCheck } from "react-icons/fi";

const QuizNavigation = ({
  currentQuestion,
  totalQuestions,
  onPrevious,
  onNext,
  onSubmit,
}) => {
  const isFirst = currentQuestion === 0;
  const isLast = currentQuestion === totalQuestions - 1;

  return (
    <div className="mt-5 flex items-center justify-between">

      <button
        type="button"
        onClick={onPrevious}
        disabled={isFirst}
        className="btn btn-outline gap-2"
      >
        <FiArrowLeft />
        Previous
      </button>

      {isLast ? (
        <button
          type="button"
          onClick={onSubmit}
          className="btn btn-success gap-2"
        >
          <FiCheck />
          Submit Quiz
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          className="btn btn-primary gap-2"
        >
          Next
          <FiArrowRight />
        </button>
      )}

    </div>
  );
};

export default QuizNavigation;