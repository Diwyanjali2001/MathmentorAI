import LessonSlide from "./LessonSlide";
import SlideNavigation from "./SlideNavigation";

const LessonViewer = ({
  slides = [],
  currentSlide = 0,
  onNext,
  onPrevious,
}) => {
  const current = slides[currentSlide];

  if (!current) {
    return (
      <div className="alert">
        No lesson content available.
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl">
      <LessonSlide slide={current} />

      <SlideNavigation
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onNext={onNext}
        onPrevious={onPrevious}
      />
    </div>
  );
};

export default LessonViewer;