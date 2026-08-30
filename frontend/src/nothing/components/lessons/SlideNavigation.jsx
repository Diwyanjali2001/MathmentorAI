import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const SlideNavigation = ({
  currentSlide,
  totalSlides,
  onNext,
  onPrevious,
}) => {
  const isFirst = currentSlide === 0;
  const isLast = currentSlide === totalSlides - 1;

  return (
    <div className="mt-5 flex items-center justify-between">

      <button
        onClick={onPrevious}
        disabled={isFirst}
        className="btn btn-outline gap-2"
      >
        <FiArrowLeft />
        Previous
      </button>

      <span className="text-sm font-medium text-base-content/60">
        {currentSlide + 1} / {totalSlides}
      </span>

      <button
        onClick={onNext}
        disabled={isLast}
        className="btn btn-primary gap-2"
      >
        Next
        <FiArrowRight />
      </button>

    </div>
  );
};

export default SlideNavigation;