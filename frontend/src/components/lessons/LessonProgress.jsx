const LessonProgress = ({
  currentSlide,
  totalSlides,
}) => {
  const progress =
    totalSlides > 0
      ? ((currentSlide + 1) / totalSlides) * 100
      : 0;

  return (
    <div
      className="
        rounded-2xl
        border border-purple-100
        bg-white
        p-5
        shadow-sm
        transition-shadow duration-300
        hover:shadow-md
      "
    >
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-700">
            Lesson Progress
          </p>

          <p className="mt-0.5 text-xs text-gray-400">
            Keep going, you're doing great!
          </p>
        </div>

        <span
          className="
            rounded-full
            bg-purple-100
            px-3
            py-1
            text-sm
            font-bold
            text-purple-700
          "
        >
          {Math.round(progress)}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
        <div
          className="
            h-full
            rounded-full
            bg-gradient-to-r
            from-purple-600
            to-violet-600
            transition-all
            duration-500
            ease-out
          "
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      {/* Slide Information */}
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs font-medium text-gray-500">
          Slide {currentSlide + 1} of {totalSlides}
        </p>

        <p className="text-xs font-medium text-purple-600">
          {Math.round(progress)}% completed
        </p>
      </div>
    </div>
  );
};

export default LessonProgress;