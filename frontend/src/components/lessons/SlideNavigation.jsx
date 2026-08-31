import {
  FiArrowLeft,
  FiArrowRight,
} from "react-icons/fi";

const SlideNavigation = ({
  currentSlide,
  totalSlides,
  onNext,
  onPrevious,
}) => {
  const isFirst = currentSlide === 0;
  const isLast =
    currentSlide === totalSlides - 1;

  return (
    <div className="flex items-center justify-between gap-4">

      {/* =====================================================
          PREVIOUS BUTTON
      ====================================================== */}

      <button
        type="button"
        onClick={onPrevious}
        disabled={isFirst}
        className="
          btn
          gap-2
          border-purple-200
          bg-white
          text-purple-700
          hover:border-purple-600
          hover:bg-purple-50
          disabled:border-gray-200
          disabled:bg-gray-100
          disabled:text-gray-400
        "
      >
        <FiArrowLeft className="text-lg" />

        <span className="hidden sm:inline">
          Previous
        </span>
      </button>

      {/* =====================================================
          SLIDE INDICATOR
      ====================================================== */}

      <div className="flex items-center gap-2">

        <span className="text-sm font-semibold text-purple-700">
          {currentSlide + 1}
        </span>

        <span className="text-sm text-gray-400">
          /
        </span>

        <span className="text-sm font-medium text-gray-500">
          {totalSlides}
        </span>

      </div>

      {/* =====================================================
          NEXT BUTTON
      ====================================================== */}

      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        className="
          btn
          gap-2
          border-0
          bg-gradient-to-r
          from-purple-600
          to-violet-600
          text-white
          shadow-sm
          hover:from-purple-700
          hover:to-violet-700
          disabled:bg-gray-200
          disabled:text-gray-400
          disabled:shadow-none
        "
      >
        <span className="hidden sm:inline">
          Next
        </span>

        <FiArrowRight className="text-lg" />
      </button>

    </div>
  );
};

export default SlideNavigation;