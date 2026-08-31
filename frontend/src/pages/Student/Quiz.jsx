import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiHelpCircle,
} from "react-icons/fi";

import useQuizStore from "../../store/quizStore";

const Quiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    selectedQuiz,
    questions,
    currentQuestion,
    answers,
    fetchQuiz,
    fetchQuestions,
    setAnswer,
    nextQuestion,
    previousQuestion,
    resetQuiz,
    loading,
    error,
  } = useQuizStore();

  const [submitting, setSubmitting] = useState(false);

  // =========================================================
  // LOAD QUIZ
  // =========================================================

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        await fetchQuiz(id);
        await fetchQuestions(id);
      } catch (err) {
        toast.error(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Failed to load quiz"
        );
      }
    };

    loadQuiz();

    return () => {
      resetQuiz();
    };
  }, [id]);

  // =========================================================
  // LOADING
  // =========================================================

  if (loading && questions.length === 0) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-white">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-purple-600" />

          <p className="mt-3 text-sm text-gray-500">
            Loading quiz...
          </p>
        </div>
      </div>
    );
  }

  // =========================================================
  // ERROR
  // =========================================================

  if (error && questions.length === 0) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
          <div className="flex items-start gap-3">
            <FiHelpCircle className="mt-0.5 text-xl text-red-500" />

            <div>
              <h2 className="font-semibold text-red-700">
                Unable to load quiz
              </h2>

              <p className="mt-1 text-sm text-red-600">
                {error}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // NO QUESTIONS
  // =========================================================

  if (!questions.length) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        <div className="rounded-2xl border border-purple-100 bg-purple-50 p-8 text-center">
          <FiHelpCircle className="mx-auto text-4xl text-purple-400" />

          <h2 className="mt-4 text-xl font-bold text-gray-800">
            No Questions Found
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            There are no questions available for this quiz.
          </p>

          <button
            type="button"
            onClick={() => navigate("/student/quiz")}
            className="btn mt-5 rounded-xl border-0 bg-purple-600 px-6 text-white hover:bg-purple-700"
          >
            Back to Quizzes
          </button>
        </div>
      </div>
    );
  }

  // =========================================================
  // CURRENT QUESTION
  // =========================================================

  const question = questions[currentQuestion];

  const questionId =
    question?.id ??
    question?.questionId ??
    currentQuestion;

  const selectedAnswer = answers[questionId];

  // =========================================================
  // GET OPTION VALUE
  // =========================================================

  const getOptionValue = (option) => {
    if (typeof option === "string") {
      return option;
    }

    return (
      option?.value ??
      option?.text ??
      option?.option ??
      ""
    );
  };

  const options = [
    question?.optionA,
    question?.optionB,
    question?.optionC,
    question?.optionD,
  ].filter(Boolean);

  // =========================================================
  // ANSWER SELECT
  // =========================================================

  const handleSelectAnswer = (answer) => {
    setAnswer(questionId, answer);
  };

  // =========================================================
  // NEXT
  // =========================================================

  const handleNext = () => {
    if (!selectedAnswer) {
      toast.error("Please select an answer.");
      return;
    }

    if (currentQuestion < questions.length - 1) {
      nextQuestion();
    }
  };

  // =========================================================
  // PREVIOUS
  // =========================================================

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      previousQuestion();
    }
  };

  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = async () => {
    if (!selectedAnswer) {
      toast.error("Please select an answer.");
      return;
    }

    setSubmitting(true);

    try {
      navigate(`/student/quiz/${id}/result`);
    } finally {
      setSubmitting(false);
    }
  };

  // =========================================================
  // PROGRESS
  // =========================================================

  const progressPercentage = Math.round(
    ((currentQuestion + 1) / questions.length) * 100
  );

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="min-h-full bg-gradient-to-br from-white via-purple-50/40 to-white px-4 py-6 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-4xl">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="mb-6">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

            <div className="min-w-0">

              <div className="mb-2 flex items-center gap-2">

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100">
                  <FiHelpCircle className="text-lg text-purple-600" />
                </div>

                <span className="text-sm font-semibold text-purple-600">
                  Mathematics Quiz
                </span>

              </div>

              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                {selectedQuiz?.title || "Mathematics Quiz"}
              </h1>

              {selectedQuiz?.description && (
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-gray-500">
                  {selectedQuiz.description}
                </p>
              )}

            </div>

            {/* Question Counter */}

            <div className="shrink-0 rounded-2xl border border-purple-100 bg-white px-4 py-3 shadow-sm">

              <p className="text-xs font-medium text-gray-400">
                QUESTION
              </p>

              <p className="mt-0.5 text-lg font-bold text-purple-600">
                {currentQuestion + 1}
                <span className="font-medium text-gray-400">
                  {" "}
                  / {questions.length}
                </span>
              </p>

            </div>

          </div>

          {/* =================================================
              PROGRESS
          ================================================== */}

          <div className="mt-5 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm">

            <div className="mb-2 flex items-center justify-between">

              <span className="text-xs font-semibold text-gray-500">
                Quiz Progress
              </span>

              <span className="text-sm font-bold text-purple-600">
                {progressPercentage}%
              </span>

            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-purple-100">

              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 to-violet-600 transition-all duration-500"
                style={{
                  width: `${progressPercentage}%`,
                }}
              />

            </div>

          </div>

        </div>

        {/* =====================================================
            QUESTION CARD
        ====================================================== */}

        <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-lg shadow-purple-100/40">

          {/* Purple Top Line */}

          <div className="h-1.5 bg-gradient-to-r from-purple-500 via-violet-500 to-purple-600" />

          <div className="p-5 sm:p-7 lg:p-8">

            {/* Question Meta */}

            <div className="mb-5 flex items-center justify-between">

              <span className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-600">
                {question?.questionType || "MCQ"}
              </span>

              {question?.marks && (
                <span className="text-sm font-medium text-gray-400">
                  {question.marks}{" "}
                  {question.marks > 1 ? "marks" : "mark"}
                </span>
              )}

            </div>

            {/* Question */}

            <div className="rounded-2xl bg-gray-50 p-5 sm:p-6">

              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-purple-500">
                Question {currentQuestion + 1}
              </p>

              <h2 className="text-lg font-semibold leading-relaxed text-gray-900 sm:text-xl lg:text-2xl">
                {question?.questionText ||
                  question?.question ||
                  "Question"}
              </h2>

            </div>

            {/* =================================================
                OPTIONS
            ================================================== */}

            <div className="mt-6 space-y-3">

              {options.map((option, index) => {

                const value = getOptionValue(option);

                const isSelected =
                  selectedAnswer === value;

                const optionLabel =
                  String.fromCharCode(65 + index);

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() =>
                      handleSelectAnswer(value)
                    }
                    className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 sm:p-5 ${
                      isSelected
                        ? "border-purple-500 bg-purple-50 shadow-sm shadow-purple-100"
                        : "border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50/40 hover:shadow-sm"
                    }`}
                  >

                    {/* Option Letter */}

                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-sm font-bold transition-all ${
                        isSelected
                          ? "border-purple-600 bg-purple-600 text-white"
                          : "border-gray-200 bg-gray-50 text-gray-500 group-hover:border-purple-300 group-hover:bg-purple-100 group-hover:text-purple-600"
                      }`}
                    >
                      {optionLabel}
                    </span>

                    {/* Option Text */}

                    <span
                      className={`flex-1 text-sm font-medium leading-relaxed sm:text-base ${
                        isSelected
                          ? "text-purple-800"
                          : "text-gray-700"
                      }`}
                    >
                      {value}
                    </span>

                    {/* Selected Icon */}

                    {isSelected && (
                      <FiCheckCircle className="shrink-0 text-xl text-purple-600" />
                    )}

                  </button>
                );
              })}

            </div>

            {/* =================================================
                NAVIGATION
            ================================================== */}

            <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-6">

              {/* Previous */}

              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="btn rounded-xl border-gray-200 bg-white px-4 text-gray-600 shadow-sm hover:border-purple-300 hover:bg-purple-50 hover:text-purple-600 disabled:bg-gray-50 disabled:text-gray-300 sm:px-6"
              >
                <FiArrowLeft />
                <span className="hidden sm:inline">
                  Previous
                </span>
              </button>

              {/* Next / Submit */}

              {currentQuestion <
              questions.length - 1 ? (

                <button
                  type="button"
                  onClick={handleNext}
                  className="btn rounded-xl border-0 bg-purple-600 px-5 text-white shadow-md shadow-purple-200 hover:bg-purple-700 sm:px-7"
                >
                  <span>Next</span>
                  <FiArrowRight />
                </button>

              ) : (

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="btn rounded-xl border-0 bg-purple-600 px-5 text-white shadow-md shadow-purple-200 hover:bg-purple-700 sm:px-7"
                >
                  {submitting ? (
                    <>
                      <span className="loading loading-spinner loading-sm" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <span>Submit Quiz</span>
                      <FiCheckCircle />
                    </>
                  )}
                </button>

              )}

            </div>

          </div>
        </div>

        {/* =====================================================
            FOOTER HINT
        ====================================================== */}

        <div className="mt-4 text-center">

          <p className="text-xs text-gray-400">
            Select the answer you think is correct before
            moving to the next question.
          </p>

        </div>

      </div>
    </div>
  );
};

export default Quiz;