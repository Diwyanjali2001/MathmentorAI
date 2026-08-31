import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiBookOpen,
  FiArrowRight,
  FiAlertCircle,
  FiLayers,
} from "react-icons/fi";

import lessonService from "../../services/lessonService";

const Lessons = () => {
  const navigate = useNavigate();

  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Grades we want to load
  const grades = [6, 7, 8, 9, 10, 11];

  const subject = "algebra";
  const language = "en";

  useEffect(() => {
    const loadLessons = async () => {
      try {
        setLoading(true);
        setError("");

        const responses = await Promise.all(
          grades.map((grade) =>
            lessonService.getAILessons(
              grade,
              subject,
              language
            )
          )
        );

        console.log("ALL AI LESSON RESPONSES:", responses);

        const allLessons = [];

        responses.forEach((data, index) => {
          const grade = grades[index];

          if (
            data?.success &&
            Array.isArray(data?.lessons)
          ) {
            data.lessons.forEach((lesson) => {
              allLessons.push({
                ...lesson,
                grade: lesson.grade || grade,
              });
            });
          }
        });

        setLessons(allLessons);

        if (allLessons.length === 0) {
          setError("No lessons found.");
        }
      } catch (err) {
        console.error(
          "Failed to load AI lessons:",
          err
        );

        setError(
          err.response?.data?.error ||
            err.message ||
            "Unable to load lessons."
        );
      } finally {
        setLoading(false);
      }
    };

    loadLessons();
  }, []);

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="flex min-h-[600px] items-center justify-center px-6">
        <div className="text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50">
            <FiBookOpen className="text-3xl text-purple-600" />
          </div>

          <div className="mx-auto mt-5 h-8 w-8 animate-spin rounded-full border-4 border-purple-100 border-t-purple-600" />

          <h2 className="mt-4 text-lg font-bold text-gray-800">
            Loading Lessons
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Preparing your mathematics lessons...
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
      <div className="p-5 sm:p-6 lg:p-8">

        <div className="mx-auto max-w-3xl rounded-2xl border border-red-100 bg-red-50 p-6 shadow-sm">
          <div className="flex items-start gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100">
              <FiAlertCircle className="text-xl text-red-600" />
            </div>

            <div>
              <h2 className="font-bold text-red-700">
                Unable to load lessons
              </h2>

              <p className="mt-1 text-sm leading-6 text-red-600">
                {error}
              </p>
            </div>

          </div>
        </div>

      </div>
    );
  }

  // =========================================================
  // MAIN
  // =========================================================

  return (
    <div className="min-h-full bg-[#faf9ff] p-5 sm:p-6 lg:p-8">

      {/* =====================================================
          PAGE HEADER
      ====================================================== */}

      <div className="mb-8">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

          <div>

            {/* Small label */}
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 text-xs font-semibold text-purple-700">
              <FiBookOpen />
              Mathematics Learning
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Your Lessons
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
              Explore mathematics lessons and improve your
              knowledge step by step.
            </p>

          </div>

          {/* Lesson count */}
          <div className="flex w-fit items-center gap-3 rounded-2xl border border-purple-100 bg-white px-4 py-3 shadow-sm">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50">
              <FiLayers className="text-lg text-purple-600" />
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500">
                Available Lessons
              </p>

              <p className="text-lg font-bold text-gray-800">
                {lessons.length}
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          NO LESSONS
      ====================================================== */}

      {lessons.length === 0 ? (
        <div className="rounded-2xl border border-purple-100 bg-white p-10 text-center shadow-sm">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50">
            <FiBookOpen className="text-3xl text-purple-300" />
          </div>

          <h2 className="mt-4 text-lg font-bold text-gray-800">
            No lessons found
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            There are currently no mathematics lessons available.
          </p>

        </div>
      ) : (

        <div className="space-y-10">

          {/* =================================================
              GROUP BY GRADE
          ================================================== */}

          {grades.map((grade) => {

            const gradeLessons = lessons.filter(
              (lesson) =>
                Number(lesson.grade) === grade
            );

            if (gradeLessons.length === 0) {
              return null;
            }

            return (
              <section key={grade}>

                {/* ================= GRADE HEADER ================= */}

                <div className="mb-4 flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100">
                    <span className="text-sm font-extrabold text-purple-700">
                      {grade}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Grade {grade}
                    </h2>

                    <p className="text-sm text-gray-500">
                      Algebra lessons
                    </p>
                  </div>

                </div>

                {/* ================= LESSON CARDS ================= */}

                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

                  {gradeLessons.map((lesson, index) => (

                    <div
                      key={
                        lesson.lessonId ||
                        `${grade}-${index}`
                      }
                      className="
                        group
                        overflow-hidden
                        rounded-2xl
                        border
                        border-purple-100
                        bg-white
                        shadow-sm
                        transition-all
                        duration-200
                        hover:-translate-y-1
                        hover:border-purple-200
                        hover:shadow-lg
                        hover:shadow-purple-100/70
                      "
                    >

                      {/* Top purple section */}
                      <div className="relative bg-gradient-to-br from-purple-50 via-violet-50 to-white p-5">

                        <div className="flex items-start justify-between">

                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-purple-100">
                            <FiBookOpen className="text-xl text-purple-600" />
                          </div>

                          <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700">
                            Lesson {lesson.order || index + 1}
                          </span>

                        </div>

                      </div>

                      {/* Card content */}
                      <div className="p-5">

                        <h3 className="line-clamp-2 min-h-[3.5rem] text-lg font-bold leading-7 text-gray-900">
                          {lesson.lessonTitle}
                        </h3>

                        <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-sm leading-5 text-gray-500">
                          {lesson.topic}
                        </p>

                        {/* Subtopics */}
                        <div className="mt-4 flex items-center gap-2">

                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50">
                            <FiLayers className="text-sm text-purple-600" />
                          </div>

                          <div>
                            <p className="text-xs text-gray-400">
                              Content
                            </p>

                            <p className="text-sm font-semibold text-gray-700">
                              {lesson.subtopics?.length || 0} subtopics
                            </p>
                          </div>

                        </div>

                        {/* Button */}
                        <button
                          type="button"
                          onClick={() =>
                            navigate(
                              `/student/lessons/${lesson.lessonId}`,
                              {
                                state: {
                                  grade: lesson.grade,
                                  subject,
                                  language,
                                },
                              }
                            )
                          }
                          className="
                            mt-5
                            flex
                            w-full
                            items-center
                            justify-center
                            gap-2
                            rounded-xl
                            bg-purple-600
                            px-4
                            py-3
                            text-sm
                            font-bold
                            text-white
                            shadow-sm
                            shadow-purple-200
                            transition-all
                            duration-200
                            hover:bg-purple-700
                            hover:shadow-md
                            active:scale-[0.98]
                          "
                        >
                          View Lesson
                          <FiArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
                        </button>

                      </div>

                    </div>

                  ))}

                </div>

              </section>
            );
          })}

        </div>
      )}

    </div>
  );
};

export default Lessons;