import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
} from "react-icons/fi";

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
    <div className="mt-6 flex items-center justify-between gap-4">

      {/* Previous Button */}
      <button
        type="button"
        onClick={onPrevious}
        disabled={isFirst}
        className="
          btn
          btn-outline
          gap-2
          border-purple-300
          text-purple-700
          hover:border-purple-600
          hover:bg-purple-50
          disabled:border-base-300
          disabled:text-base-content/30
        "
      >
        <FiArrowLeft />
        Previous
      </button>

      {/* Question Counter */}
      <div
        className="
          hidden
          rounded-full
          bg-purple-50
          px-4 py-2
          text-sm
          font-semibold
          text-purple-700
          sm:block
        "
      >
        {currentQuestion + 1} / {totalQuestions}
      </div>

      {/* Next / Submit */}
      {isLast ? (
        <button
          type="button"
          onClick={onSubmit}
          className="
            btn
            gap-2
            border-0
            bg-gradient-to-r
            from-purple-600
            to-violet-600
            text-white
            shadow-md
            hover:from-purple-700
            hover:to-violet-700
          "
        >
          <FiCheck />
          Submit Quiz
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          className="
            btn
            gap-2
            border-0
            bg-gradient-to-r
            from-purple-600
            to-violet-600
            text-white
            shadow-md
            hover:from-purple-700
            hover:to-violet-700
          "
        >
          Next
          <FiArrowRight />
        </button>
      )}

    </div>
  );
};

export default QuizNavigation;