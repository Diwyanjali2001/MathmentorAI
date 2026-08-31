import { useEffect, useMemo, useState } from "react";

import LessonSlide from "./LessonSlide";
import SlideNavigation from "./SlideNavigation";
import LessonProgress from "./LessonProgress";

const LessonViewer = ({
  lesson,
  metadata,
  grade,
  subject,
  language,
  lessonId,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // =========================================================
  // FIND SLIDES
  // =========================================================

  const slides = useMemo(() => {
    if (!lesson) {
      return [];
    }

    if (Array.isArray(lesson.slides)) {
      return lesson.slides;
    }

    if (Array.isArray(lesson.content)) {
      return lesson.content;
    }

    if (Array.isArray(lesson.lessonSlides)) {
      return lesson.lessonSlides;
    }

    if (Array.isArray(lesson.contents)) {
      return lesson.contents;
    }

    return [];
  }, [lesson]);

  // =========================================================
  // RESET WHEN LESSON CHANGES
  // =========================================================

  useEffect(() => {
    setCurrentSlide(0);
  }, [lessonId]);

  // =========================================================
  // NO SLIDES
  // =========================================================

  if (slides.length === 0) {
    return (
      <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm">
        <div className="flex min-h-[320px] flex-col items-center justify-center px-6 py-12 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50">
            <svg
              className="h-8 w-8 text-purple-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18s-3.332.477-4.5 1.253"
              />
            </svg>
          </div>

          <h2 className="text-xl font-bold text-gray-800">
            Lesson Content Unavailable
          </h2>

          <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
            No lesson slides were found for this lesson.
            Please try again or select another lesson.
          </p>
        </div>
      </div>
    );
  }

  // =========================================================
  // NAVIGATION
  // =========================================================

  const goNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const goPrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  const goToSlide = (index) => {
    if (index >= 0 && index < slides.length) {
      setCurrentSlide(index);
    }
  };

  // =========================================================
  // CURRENT SLIDE
  // =========================================================

  const slide = slides[currentSlide];

  // =========================================================
  // LESSON INFORMATION
  // =========================================================

  const lessonTitle =
    metadata?.title ||
    lesson?.title ||
    lesson?.lessonTitle ||
    "Mathematics Lesson";

  return (
    <div className="space-y-5">

      {/* =====================================================
          LESSON HEADER
      ====================================================== */}

      <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm">

        <div className="bg-gradient-to-r from-purple-700 via-purple-600 to-violet-600 px-6 py-6 text-white">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-purple-100">
                Mathematics Lesson
              </p>

              <h1 className="text-xl font-bold sm:text-2xl">
                {lessonTitle}
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-purple-100">

                {grade && (
                  <span className="rounded-full bg-white/15 px-3 py-1">
                    Grade {grade}
                  </span>
                )}

                {subject && (
                  <span className="rounded-full bg-white/15 px-3 py-1 capitalize">
                    {subject}
                  </span>
                )}

                {language && (
                  <span className="rounded-full bg-white/15 px-3 py-1">
                    {language === "si" ? "සිංහල" : "English"}
                  </span>
                )}

              </div>
            </div>

            {/* Slide Counter */}

            <div className="flex h-14 min-w-14 items-center justify-center rounded-2xl bg-white/15 px-4 backdrop-blur-sm">

              <div className="text-center">
                <p className="text-lg font-bold">
                  {currentSlide + 1}
                </p>

                <p className="text-[11px] text-purple-100">
                  of {slides.length}
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* =====================================================
          PROGRESS
      ====================================================== */}

      <LessonProgress
        currentSlide={currentSlide}
        totalSlides={slides.length}
      />

      {/* =====================================================
          SLIDE
      ====================================================== */}

      <div className="transition-all duration-300">
        <LessonSlide
          slide={slide}
          slideNumber={currentSlide + 1}
          totalSlides={slides.length}
        />
      </div>

      {/* =====================================================
          NAVIGATION
      ====================================================== */}

      <div className="rounded-2xl border border-purple-100 bg-white p-4 shadow-sm">

        <SlideNavigation
          currentSlide={currentSlide}
          totalSlides={slides.length}
          onPrevious={goPrevious}
          onNext={goNext}
          onSelect={goToSlide}
        />

      </div>

    </div>
  );
};

export default LessonViewer;