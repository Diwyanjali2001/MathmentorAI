import { useState } from "react";
import {
  FiCpu,
  FiPlay,
  FiCheckCircle,
  FiArrowRight,
  FiArrowLeft,
  FiRefreshCw,
  FiBookOpen,
  FiAward,
} from "react-icons/fi";

import quizStore from "../../store/quizStore";

const AIQuiz = () => {
  const {
    aiQuiz,
    questions,
    currentQuestion,
    answers,
    loading,
    error,
    generateAIQuiz,
    setAnswer,
    nextQuestion,
    previousQuestion,
    clearAIQuiz,
  } = quizStore();

  const [grade, setGrade] = useState(10);
  const [subject, setSubject] = useState("algebra");
  const [language, setLanguage] = useState("en");

  // =========================================================
  // GENERATE QUIZ
  // =========================================================

  const handleGenerate = async () => {
    try {
      await generateAIQuiz({
        grade: Number(grade),
        subject,
        language,
      });
    } catch (err) {
      console.error(err);
    }
  };

  // =========================================================
  // START SCREEN
  // =========================================================

  if (!aiQuiz) {
    return (
      <div className="min-h-full bg-purple-50/40 p-4 sm:p-6">
        <div className="mx-auto max-w-3xl">

          {/* =================================================
              PAGE HEADER
          ================================================= */}

          <div className="mb-7">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-purple-600">
              <FiCpu />
              <span>AI Powered Learning</span>
            </div>

            <h1 className="text-2xl font-extrabold text-gray-800 sm:text-3xl">
              AI Quiz Generator
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
              Generate a personalized Mathematics quiz based on
              your grade, topic, and preferred language.
            </p>
          </div>

          {/* =================================================
              GENERATOR CARD
          ================================================= */}

          <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-lg shadow-purple-100/50">

            {/* Top Purple Header */}

            <div className="bg-gradient-to-r from-purple-600 to-violet-500 px-6 py-6 text-white sm:px-8">
              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                  <FiCpu className="text-2xl" />
                </div>

                <div>
                  <h2 className="text-xl font-bold">
                    Create Your AI Quiz
                  </h2>

                  <p className="mt-1 text-sm text-purple-100">
                    Choose your learning preferences
                  </p>
                </div>

              </div>
            </div>

            {/* Form */}

            <div className="space-y-5 p-6 sm:p-8">

              {/* =================================================
                  GRADE
              ================================================= */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Grade
                </label>

                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="
                    select
                    w-full
                    rounded-xl
                    border-purple-100
                    bg-white
                    text-gray-700
                    shadow-sm
                    outline-none
                    focus:border-purple-400
                    focus:outline-none
                    focus:ring-2
                    focus:ring-purple-100
                  "
                >
                  {[6, 7, 8, 9, 10, 11].map((item) => (
                    <option key={item} value={item}>
                      Grade {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* =================================================
                  SUBJECT
              ================================================= */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Subject / Topic
                </label>

                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="
                    select
                    w-full
                    rounded-xl
                    border-purple-100
                    bg-white
                    text-gray-700
                    shadow-sm
                    outline-none
                    focus:border-purple-400
                    focus:outline-none
                    focus:ring-2
                    focus:ring-purple-100
                  "
                >
                  <option value="algebra">
                    Algebra
                  </option>

                  <option value="geometry">
                    Geometry
                  </option>

                  <option value="fractions">
                    Fractions
                  </option>

                  <option value="equations">
                    Equations
                  </option>

                  <option value="mathematics">
                    Mathematics
                  </option>
                </select>
              </div>

              {/* =================================================
                  LANGUAGE
              ================================================= */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Language
                </label>

                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="
                    select
                    w-full
                    rounded-xl
                    border-purple-100
                    bg-white
                    text-gray-700
                    shadow-sm
                    outline-none
                    focus:border-purple-400
                    focus:outline-none
                    focus:ring-2
                    focus:ring-purple-100
                  "
                >
                  <option value="en">
                    English
                  </option>

                  <option value="si">
                    Sinhala
                  </option>
                </select>
              </div>

              {/* =================================================
                  ERROR
              ================================================= */}

              {error && (
                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* =================================================
                  GENERATE BUTTON
              ================================================= */}

              <button
                type="button"
                onClick={handleGenerate}
                disabled={loading}
                className="
                  btn
                  mt-2
                  h-12
                  w-full
                  rounded-xl
                  border-0
                  bg-purple-600
                  text-white
                  shadow-md
                  shadow-purple-200
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:bg-purple-700
                  hover:shadow-lg
                  disabled:opacity-60
                "
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm" />
                    Generating Quiz...
                  </>
                ) : (
                  <>
                    <FiPlay className="text-lg" />
                    Generate AI Quiz
                  </>
                )}
              </button>

            </div>
          </div>

          {/* =================================================
              SMALL INFO
          ================================================= */}

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
            <FiBookOpen />
            <span>
              Personalized practice powered by AI
            </span>
          </div>

        </div>
      </div>
    );
  }

  // =========================================================
  // QUIZ SCREEN
  // =========================================================

  const question = questions[currentQuestion];

  if (!question) {
    return (
      <div className="min-h-full bg-purple-50/40 p-6">
        <div className="mx-auto max-w-xl">

          <div className="rounded-3xl border border-purple-100 bg-white p-8 text-center shadow-lg">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
              <FiAward className="text-2xl text-purple-600" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-gray-800">
              No Questions Found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              No questions were found in this AI quiz.
            </p>

            <button
              type="button"
              onClick={clearAIQuiz}
              className="btn mt-6 rounded-xl bg-purple-600 text-white hover:bg-purple-700"
            >
              <FiRefreshCw />
              Generate Again
            </button>

          </div>

        </div>
      </div>
    );
  }

  // =========================================================
  // QUESTION DATA
  // =========================================================

  const questionId =
    question.questionId || currentQuestion;

  const selectedAnswer =
    answers[questionId];

  const isLastQuestion =
    currentQuestion === questions.length - 1;

  const progress =
    Math.round(
      ((currentQuestion + 1) / questions.length) * 100
    );

  // =========================================================
  // QUIZ SCREEN
  // =========================================================

  return (
    <div className="min-h-full bg-purple-50/40 p-4 sm:p-6">
      <div className="mx-auto max-w-4xl">

        {/* =================================================
            QUIZ HEADER
        ================================================= */}

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-purple-600">
              <FiCpu />
              AI Quiz
            </div>

            <h1 className="text-xl font-extrabold text-gray-800 sm:text-2xl">
              {aiQuiz.title || "AI Mathematics Quiz"}
            </h1>

            <p className="mt-1 text-sm capitalize text-gray-500">
              Grade {aiQuiz.grade} • {aiQuiz.subject}
            </p>
          </div>

          <button
            type="button"
            onClick={clearAIQuiz}
            className="
              btn
              btn-outline
              h-10
              rounded-xl
              border-purple-200
              bg-white
              text-purple-600
              hover:border-purple-300
              hover:bg-purple-50
              hover:text-purple-700
            "
          >
            <FiRefreshCw />
            New Quiz
          </button>

        </div>

        {/* =================================================
            PROGRESS CARD
        ================================================= */}

        <div className="mb-5 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm sm:p-5">

          <div className="mb-2 flex items-center justify-between text-sm">

            <span className="font-semibold text-gray-700">
              Question {currentQuestion + 1} of{" "}
              {questions.length}
            </span>

            <span className="font-bold text-purple-600">
              {progress}%
            </span>

          </div>

          <progress
            className="progress h-2 w-full"
            value={progress}
            max="100"
          />

        </div>

        {/* =================================================
            QUESTION CARD
        ================================================= */}

        <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-lg shadow-purple-100/40">

          <div className="p-5 sm:p-8">

            {/* Question Meta */}

            <div className="mb-5 flex flex-wrap items-center gap-2">

              <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-bold uppercase text-purple-700">
                {question.difficulty || "EASY"}
              </span>

              <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-600">
                {question.marks || 1} Mark
              </span>

            </div>

            {/* Question */}

            <h2 className="mb-7 text-lg font-bold leading-8 text-gray-800 sm:text-xl">
              {question.questionText}
            </h2>

            {/* =================================================
                OPTIONS
            ================================================= */}

            <div className="space-y-3">

              {["A", "B", "C", "D"].map(
                (option) => {
                  const optionText =
                    question[`option${option}`];

                  if (!optionText) {
                    return null;
                  }

                  const selected =
                    selectedAnswer === option;

                  return (
                    <button
                      type="button"
                      key={option}
                      onClick={() =>
                        setAnswer(
                          questionId,
                          option
                        )
                      }
                      className={`
                        group
                        flex
                        w-full
                        items-center
                        gap-4
                        rounded-2xl
                        border
                        p-4
                        text-left
                        transition-all
                        duration-200
                        ${
                          selected
                            ? "border-purple-500 bg-purple-50 shadow-sm"
                            : "border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50/50"
                        }
                      `}
                    >

                      {/* Option Letter */}

                      <span
                        className={`
                          flex
                          h-10
                          w-10
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          text-sm
                          font-bold
                          transition
                          ${
                            selected
                              ? "bg-purple-600 text-white shadow-md shadow-purple-200"
                              : "bg-purple-50 text-purple-600 group-hover:bg-purple-100"
                          }
                        `}
                      >
                        {option}
                      </span>

                      {/* Option Text */}

                      <span
                        className={`
                          flex-1
                          text-sm
                          font-medium
                          leading-6
                          ${
                            selected
                              ? "text-purple-800"
                              : "text-gray-700"
                          }
                        `}
                      >
                        {optionText}
                      </span>

                      {/* Selected Icon */}

                      {selected && (
                        <FiCheckCircle className="shrink-0 text-xl text-purple-600" />
                      )}

                    </button>
                  );
                }
              )}

            </div>

            {/* =================================================
                NAVIGATION
            ================================================= */}

            <div className="mt-8 flex items-center justify-between border-t border-purple-50 pt-6">

              <button
                type="button"
                onClick={previousQuestion}
                disabled={currentQuestion === 0}
                className="
                  btn
                  btn-outline
                  h-11
                  rounded-xl
                  border-gray-200
                  bg-white
                  px-4
                  text-gray-600
                  hover:border-purple-300
                  hover:bg-purple-50
                  hover:text-purple-700
                  disabled:opacity-40
                  sm:px-5
                "
              >
                <FiArrowLeft />
                <span className="hidden sm:inline">
                  Previous
                </span>
              </button>

              {!isLastQuestion ? (
                <button
                  type="button"
                  onClick={nextQuestion}
                  disabled={!selectedAnswer}
                  className="
                    btn
                    h-11
                    rounded-xl
                    border-0
                    bg-purple-600
                    px-5
                    text-white
                    shadow-md
                    shadow-purple-200
                    hover:bg-purple-700
                    disabled:opacity-40
                    sm:px-6
                  "
                >
                  <span>Next</span>
                  <FiArrowRight />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    alert(
                      "Quiz completed successfully!"
                    );
                  }}
                  disabled={!selectedAnswer}
                  className="
                    btn
                    h-11
                    rounded-xl
                    border-0
                    bg-emerald-500
                    px-5
                    text-white
                    shadow-md
                    shadow-emerald-100
                    hover:bg-emerald-600
                    disabled:opacity-40
                    sm:px-6
                  "
                >
                  <FiCheckCircle />
                  <span>Finish Quiz</span>
                </button>
              )}

            </div>

          </div>
        </div>

        {/* =================================================
            FOOTER
        ================================================= */}

        <div className="mt-5 text-center text-xs text-gray-400">
          Select the best answer before moving to the next question.
        </div>

      </div>
    </div>
  );
};

export default AIQuiz;