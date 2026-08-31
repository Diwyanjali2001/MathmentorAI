import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  FiArrowLeft,
  FiBookOpen,
  FiAlertCircle,
  FiCheckCircle,
  FiHelpCircle,
  FiTarget,
  FiAward,
  FiAlertTriangle,
  FiFileText,
} from "react-icons/fi";

import lessonService from "../../services/lessonService";

const LessonDetails = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  const [lessonData, setLessonData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const grade = 10;
  const subject = "algebra";
  const language = "en";

  // =========================================================
  // LOAD LESSON
  // =========================================================

  useEffect(() => {
    const loadLesson = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await lessonService.getAILessonById(
          lessonId,
          grade,
          subject,
          language
        );

        console.log("AI LESSON RESPONSE:", data);

        if (data?.success && data?.lesson) {
          setLessonData(data);
        } else {
          setError(
            data?.error || "Lesson data was not returned."
          );
        }
      } catch (err) {
        console.error("FAILED TO LOAD LESSON:", err);

        setError(
          err.response?.data?.error ||
            err.message ||
            "Unable to load lesson."
        );
      } finally {
        setLoading(false);
      }
    };

    if (lessonId) {
      loadLesson();
    } else {
      setError("Lesson ID is missing.");
      setLoading(false);
    }
  }, [lessonId]);

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="flex min-h-[600px] items-center justify-center bg-purple-50/40">
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-100 border-t-purple-600" />
          </div>

          <h2 className="font-semibold text-gray-800">
            Loading your lesson
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Please wait while we prepare the lesson...
          </p>
        </div>
      </div>
    );
  }

  // =========================================================
  // ERROR
  // =========================================================

  if (error) {
    return (
      <div className="min-h-full bg-purple-50/40 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-5xl">

          <button
            type="button"
            onClick={() => navigate("/student/lessons")}
            className="mb-6 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-purple-700 transition hover:bg-purple-100"
          >
            <FiArrowLeft />
            Back to Lessons
          </button>

          <div className="rounded-3xl border border-red-100 bg-white p-8 shadow-sm">
            <div className="flex flex-col items-center text-center sm:flex-row sm:text-left">

              <div className="mb-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-50 sm:mb-0 sm:mr-5">
                <FiAlertCircle className="text-2xl text-red-500" />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Unable to load lesson
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-4 rounded-xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-700"
                >
                  Try Again
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    );
  }

  // =========================================================
  // NO DATA
  // =========================================================

  if (!lessonData?.lesson) {
    return (
      <div className="min-h-full bg-purple-50/40 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-5xl">

          <button
            type="button"
            onClick={() => navigate("/student/lessons")}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-purple-700 transition hover:bg-purple-100"
          >
            <FiArrowLeft />
            Back to Lessons
          </button>

          <div className="mt-6 rounded-3xl border border-purple-100 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50">
              <FiBookOpen className="text-3xl text-purple-400" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-gray-800">
              Lesson not found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              The requested lesson could not be found.
            </p>
          </div>

        </div>
      </div>
    );
  }

  // =========================================================
  // LESSON DATA
  // =========================================================

  const lesson = lessonData.lesson;
  const metadata = lessonData.metadata || {};

  const slides = Array.isArray(lesson.slides)
    ? lesson.slides
    : [];

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="min-h-full bg-gradient-to-br from-purple-50/70 via-white to-violet-50/50 p-4 sm:p-6 lg:p-8">

      <div className="mx-auto max-w-6xl">

        {/* =====================================================
            BACK BUTTON
        ====================================================== */}

        <button
          type="button"
          onClick={() => navigate("/student/lessons")}
          className="mb-5 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-purple-700 transition hover:bg-purple-100"
        >
          <FiArrowLeft />
          Back to Lessons
        </button>

        {/* =====================================================
            LESSON HEADER
        ====================================================== */}

        <div className="mb-6 overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm">

          <div className="bg-gradient-to-r from-purple-600 to-violet-600 px-6 py-7 sm:px-8">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                  <FiBookOpen className="text-2xl" />
                </div>

                <div>
                  <p className="text-sm font-medium text-purple-100">
                    Grade {lesson.grade || grade}
                    {" • "}
                    {metadata.topic ||
                      lesson.topic ||
                      "Algebra"}
                  </p>

                  <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                    {metadata.title ||
                      lesson.lessonTitle ||
                      "Mathematics Lesson"}
                  </h1>
                </div>

              </div>

              <div className="flex shrink-0 items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-sm">
                <FiFileText />
                {slides.length}{" "}
                {slides.length === 1
                  ? "Slide"
                  : "Slides"}
              </div>

            </div>

          </div>

          {/* Header bottom */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-6 py-4 sm:px-8">

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <FiBookOpen className="text-purple-500" />
              <span>
                {lesson.subject || "Mathematics"}
              </span>
            </div>

            <div className="h-4 w-px bg-gray-200" />

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <FiTarget className="text-purple-500" />
              <span>
                {metadata.topic ||
                  lesson.topic ||
                  "Algebra"}
              </span>
            </div>

          </div>
        </div>

        {/* =====================================================
            LESSON CONTENT
        ====================================================== */}

        {slides.length === 0 ? (
          <div className="rounded-3xl border border-purple-100 bg-white p-10 text-center shadow-sm">
            <FiBookOpen className="mx-auto text-4xl text-purple-300" />

            <h2 className="mt-4 text-lg font-bold text-gray-800">
              No lesson slides available
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              There is currently no content available for this lesson.
            </p>
          </div>
        ) : (
          <div className="space-y-6">

            {slides.map((slide, index) => (

              <div
                key={slide.slideNumber || index}
                className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm transition hover:shadow-md"
              >

                {/* =================================================
                    SLIDE TOP
                ================================================== */}

                <div className="flex items-center justify-between border-b border-purple-100 bg-purple-50/70 px-5 py-4 sm:px-6">

                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-600 text-sm font-bold text-white shadow-sm">
                      {slide.slideNumber || index + 1}
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-purple-500">
                        Lesson Slide
                      </p>

                      <p className="text-sm font-semibold text-gray-700">
                        Slide {slide.slideNumber || index + 1}
                      </p>
                    </div>

                  </div>

                  {slide.slideType && (
                    <span className="rounded-full border border-purple-200 bg-white px-3 py-1 text-xs font-semibold capitalize text-purple-700">
                      {slide.slideType}
                    </span>
                  )}

                </div>

                {/* =================================================
                    SLIDE BODY
                ================================================== */}

                <div className="p-5 sm:p-7">

                  {/* TITLE */}

                  {slide.title && (
                    <h2 className="mb-5 text-xl font-bold leading-snug text-gray-800 sm:text-2xl">
                      {slide.title}
                    </h2>
                  )}

                  {/* CONTENT */}

                  {slide.content && (
                    <div className="rounded-2xl bg-gray-50/80 p-5">
                      <p className="whitespace-pre-line text-[15px] leading-8 text-gray-600">
                        {slide.content}
                      </p>
                    </div>
                  )}

                  {/* =================================================
                      LEARNING OBJECTIVES
                  ================================================== */}

                  {Array.isArray(slide.learningObjectives) &&
                    slide.learningObjectives.length > 0 && (

                      <div className="mt-6 rounded-2xl border border-purple-100 bg-purple-50/60 p-5">

                        <div className="mb-4 flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100">
                            <FiTarget className="text-lg text-purple-600" />
                          </div>

                          <div>
                            <h3 className="font-bold text-gray-800">
                              Learning Objectives
                            </h3>

                            <p className="text-xs text-gray-500">
                              What you will learn
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {slide.learningObjectives.map(
                            (item, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-3"
                              >
                                <FiCheckCircle className="mt-1 shrink-0 text-purple-600" />

                                <p className="text-sm leading-6 text-gray-600">
                                  {item}
                                </p>
                              </div>
                            )
                          )}
                        </div>

                      </div>
                    )}

                  {/* =================================================
                      QUESTIONS
                  ================================================== */}

                  {Array.isArray(slide.questions) &&
                    slide.questions.length > 0 && (

                      <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">

                        <div className="mb-4 flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
                            <FiHelpCircle className="text-lg text-blue-600" />
                          </div>

                          <div>
                            <h3 className="font-bold text-gray-800">
                              Questions
                            </h3>

                            <p className="text-xs text-gray-500">
                              Test your understanding
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {slide.questions.map(
                            (question, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-3 rounded-xl bg-white p-4"
                              >
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                                  {i + 1}
                                </span>

                                <p className="text-sm leading-6 text-gray-600">
                                  {question}
                                </p>
                              </div>
                            )
                          )}
                        </div>

                      </div>
                    )}

                  {/* =================================================
                      SOLUTION / STEPS
                  ================================================== */}

                  {Array.isArray(slide.steps) &&
                    slide.steps.length > 0 && (

                      <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5">

                        <div className="mb-4 flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100">
                            <FiBookOpen className="text-lg text-indigo-600" />
                          </div>

                          <div>
                            <h3 className="font-bold text-gray-800">
                              Step-by-Step Solution
                            </h3>

                            <p className="text-xs text-gray-500">
                              Follow each step carefully
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {slide.steps.map(
                            (step, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-white p-4"
                              >
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                                  {i + 1}
                                </div>

                                <p className="whitespace-pre-line pt-1 font-mono text-sm leading-6 text-gray-600">
                                  {step}
                                </p>
                              </div>
                            )
                          )}
                        </div>

                      </div>
                    )}

                  {/* =================================================
                      ANSWER
                  ================================================== */}

                  {slide.answer && (
                    <div className="mt-6 rounded-2xl border border-green-100 bg-green-50 p-5">

                      <div className="flex items-start gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100">
                          <FiCheckCircle className="text-lg text-green-600" />
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wide text-green-600">
                            Answer
                          </p>

                          <p className="mt-1 font-semibold leading-7 text-green-900">
                            {slide.answer}
                          </p>
                        </div>

                      </div>

                    </div>
                  )}

                  {/* =================================================
                      FORMULAS
                  ================================================== */}

                  {Array.isArray(slide.formulas) &&
                    slide.formulas.length > 0 && (

                      <div className="mt-6 rounded-2xl border border-purple-100 bg-purple-50 p-5">

                        <div className="mb-4 flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100">
                            <FiFileText className="text-lg text-purple-600" />
                          </div>

                          <h3 className="font-bold text-gray-800">
                            Formulae
                          </h3>
                        </div>

                        <div className="space-y-3">
                          {slide.formulas.map(
                            (formula, i) => (
                              <div
                                key={i}
                                className="rounded-xl border border-purple-100 bg-white px-5 py-4"
                              >
                                <p className="text-center font-mono text-sm font-semibold text-purple-800 sm:text-base">
                                  {formula}
                                </p>
                              </div>
                            )
                          )}
                        </div>

                      </div>
                    )}

                  {/* =================================================
                      COMMON MISTAKES
                  ================================================== */}

                  {Array.isArray(slide.mistakes) &&
                    slide.mistakes.length > 0 && (

                      <div className="mt-6 rounded-2xl border border-orange-100 bg-orange-50 p-5">

                        <div className="mb-4 flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100">
                            <FiAlertTriangle className="text-lg text-orange-600" />
                          </div>

                          <div>
                            <h3 className="font-bold text-gray-800">
                              Common Mistakes
                            </h3>

                            <p className="text-xs text-gray-500">
                              Things to watch out for
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {slide.mistakes.map(
                            (mistake, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-3 rounded-xl bg-white p-4"
                              >
                                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange-500" />

                                <p className="text-sm leading-6 text-orange-800">
                                  {mistake}
                                </p>
                              </div>
                            )
                          )}
                        </div>

                      </div>
                    )}

                  {/* =================================================
                      KEY POINTS
                  ================================================== */}

                  {Array.isArray(slide.points) &&
                    slide.points.length > 0 && (

                      <div className="mt-6 rounded-2xl border border-purple-100 bg-purple-50/50 p-5">

                        <div className="mb-4 flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100">
                            <FiAward className="text-lg text-purple-600" />
                          </div>

                          <div>
                            <h3 className="font-bold text-gray-800">
                              Key Points
                            </h3>

                            <p className="text-xs text-gray-500">
                              Remember these important ideas
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {slide.points.map(
                            (point, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-3 rounded-xl bg-white p-4"
                              >
                                <FiCheckCircle className="mt-1 shrink-0 text-purple-600" />

                                <p className="text-sm leading-6 text-gray-600">
                                  {point}
                                </p>
                              </div>
                            )
                          )}
                        </div>

                      </div>
                    )}

                </div>

              </div>

            ))}

          </div>
        )}

        {/* =====================================================
            BOTTOM
        ====================================================== */}

        {slides.length > 0 && (
          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-3xl border border-purple-100 bg-white p-5 shadow-sm sm:flex-row sm:px-6">

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100">
                <FiCheckCircle className="text-purple-600" />
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Lesson content completed
                </p>

                <p className="text-xs text-gray-500">
                  Review the slides before taking the quiz.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate("/student/lessons")}
              className="btn w-full rounded-xl border-0 bg-purple-600 px-6 text-white hover:bg-purple-700 sm:w-auto"
            >
              Back to Lessons
            </button>

          </div>
        )}

      </div>
    </div>
  );
};

export default LessonDetails;