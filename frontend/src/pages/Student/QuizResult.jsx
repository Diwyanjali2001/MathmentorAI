import { Link, useLocation } from "react-router-dom";
import {
  FiCheckCircle,
  FiXCircle,
  FiArrowLeft,
  FiArrowRight,
  FiAward,
} from "react-icons/fi";

import useQuizStore from "../../store/quizStore";

const QuizResult = () => {
  const location = useLocation();

  const {
    questions,
    answers,
    aiQuiz,
  } = useQuizStore();

  // =========================================================
  // GET QUESTION ID
  // =========================================================

  const getQuestionId = (question, index) => {
    return (
      question?.id ??
      question?.questionId ??
      question?.question_id ??
      index
    );
  };

  // =========================================================
  // GET QUESTION TEXT
  // =========================================================

  const getQuestionText = (question) => {
    return (
      question?.questionText ??
      question?.question ??
      question?.text ??
      "Question"
    );
  };

  // =========================================================
  // GET CORRECT ANSWER
  // =========================================================

  const getCorrectAnswer = (question) => {
    return (
      question?.correctAnswer ??
      question?.answer ??
      question?.correctOption ??
      question?.correct_answer ??
      ""
    );
  };

  // =========================================================
  // GET STUDENT ANSWER
  // =========================================================

  const getStudentAnswer = (question, index) => {
    const questionId = getQuestionId(question, index);

    return (
      answers?.[questionId] ??
      answers?.[String(questionId)] ??
      ""
    );
  };

  // =========================================================
  // NORMALIZE ANSWER
  // =========================================================

  const normalizeAnswer = (answer) => {
    if (answer === null || answer === undefined) {
      return "";
    }

    return String(answer)
      .trim()
      .toLowerCase();
  };

  // =========================================================
  // CALCULATE RESULT
  // =========================================================

  let correctCount = 0;
  let wrongCount = 0;

  const wrongAnswers = [];

  (questions || []).forEach((question, index) => {
    const studentAnswer = getStudentAnswer(
      question,
      index
    );

    const correctAnswer =
      getCorrectAnswer(question);

    const normalizedStudentAnswer =
      normalizeAnswer(studentAnswer);

    const normalizedCorrectAnswer =
      normalizeAnswer(correctAnswer);

    const isCorrect =
      normalizedStudentAnswer !== "" &&
      normalizedCorrectAnswer !== "" &&
      normalizedStudentAnswer ===
        normalizedCorrectAnswer;

    if (isCorrect) {
      correctCount++;
    } else {
      wrongCount++;

      wrongAnswers.push({
        ...question,
        studentAnswer:
          studentAnswer || "Not answered",
        correctAnswer:
          correctAnswer || "Not available",
      });
    }
  });

  // =========================================================
  // SCORE
  // =========================================================

  const totalQuestions =
    questions?.length || 0;

  const score =
    totalQuestions > 0
      ? Math.round(
          (correctCount / totalQuestions) * 100
        )
      : 0;

  // =========================================================
  // PERFORMANCE
  // =========================================================

  const getPerformanceMessage = () => {
    if (score >= 80) {
      return "Excellent work! Keep it up.";
    }

    if (score >= 70) {
      return "Good work! You are doing well.";
    }

    if (score >= 60) {
      return "Nice effort! Keep practising.";
    }

    if (score >= 50) {
      return "You are improving. Focus on your weak areas.";
    }

    return "Keep practising and review your mistakes.";
  };

  // =========================================================
  // CLASSIFICATION
  // =========================================================

  const getClassification = () => {
    if (score < 50) return "Weak";
    if (score < 60) return "Medium";
    if (score < 70) return "Good";

    return "Excellent";
  };

  // =========================================================
  // QUIZ TITLE
  // =========================================================

  const quizTitle =
    aiQuiz?.title ||
    location.state?.quizTitle ||
    "Mathematics Quiz";

  // =========================================================
  // NO QUESTIONS
  // =========================================================

  if (!questions || questions.length === 0) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center p-6">

        <div className="w-full max-w-lg rounded-3xl border border-purple-100 bg-white p-8 text-center shadow-lg">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
            <FiXCircle className="text-4xl text-red-500" />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-gray-800">
            No Result Available
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            The quiz result could not be loaded.
          </p>

          <Link
            to="/student/quizzes"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-purple-200 transition hover:bg-purple-700"
          >
            Back to Quizzes
          </Link>

        </div>

      </div>
    );
  }

  // =========================================================
  // MAIN
  // =========================================================

  return (
    <div className="min-h-full bg-white p-4 sm:p-6 lg:p-8">

      <div className="mx-auto max-w-5xl">

        {/* =====================================================
            BACK
        ====================================================== */}

        <div className="mb-6">

          <Link
            to="/student/quizzes"
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-gray-500 transition hover:bg-purple-50 hover:text-purple-700"
          >
            <FiArrowLeft />
            Back to Quizzes
          </Link>

        </div>

        {/* =====================================================
            RESULT HERO
        ====================================================== */}

        <div className="relative overflow-hidden rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 via-white to-violet-50 shadow-lg">

          {/* Decorative circles */}

          <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-purple-100/60" />

          <div className="absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-violet-100/50" />

          <div className="relative px-5 py-10 text-center sm:px-10">

            {/* Award Icon */}

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-md ring-8 ring-purple-100/60">

              <FiAward className="text-4xl text-purple-600" />

            </div>

            <h1 className="mt-6 text-3xl font-extrabold text-gray-800 sm:text-4xl">
              Quiz Completed!
            </h1>

            <p className="mt-2 text-lg font-semibold text-purple-600">
              {quizTitle}
            </p>

            <p className="mx-auto mt-2 max-w-xl text-sm text-gray-500">
              {getPerformanceMessage()}
            </p>

            {/* SCORE */}

            <div className="my-8">

              <div className="text-7xl font-extrabold tracking-tight text-purple-600 sm:text-8xl">
                {score}%
              </div>

              <div className="mt-2 inline-flex rounded-full bg-purple-100 px-4 py-1.5 text-sm font-semibold text-purple-700">
                {getClassification()}
              </div>

              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-400">
                Your Score
              </p>

            </div>

            {/* =================================================
                STATS
            ================================================== */}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

              {/* Total */}

              <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">

                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Total
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-800">
                  {totalQuestions}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Questions
                </p>

              </div>

              {/* Correct */}

              <div className="rounded-2xl border border-green-100 bg-green-50/50 p-5 shadow-sm">

                <FiCheckCircle className="mx-auto text-2xl text-green-600" />

                <p className="mt-2 text-3xl font-bold text-green-600">
                  {correctCount}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Correct Answers
                </p>

              </div>

              {/* Wrong */}

              <div className="rounded-2xl border border-red-100 bg-red-50/50 p-5 shadow-sm">

                <FiXCircle className="mx-auto text-2xl text-red-500" />

                <p className="mt-2 text-3xl font-bold text-red-500">
                  {wrongCount}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Need Review
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* =====================================================
            WRONG ANSWERS
        ====================================================== */}

        {wrongAnswers.length > 0 && (
          <div className="mt-10">

            <div className="mb-5">

              <h2 className="text-2xl font-bold text-gray-800">
                Review Wrong Answers
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Review these questions and learn from your mistakes.
              </p>

            </div>

            <div className="space-y-5">

              {wrongAnswers.map(
                (question, index) => {

                  const correctAnswer =
                    question.correctAnswer;

                  const studentAnswer =
                    question.studentAnswer;

                  return (
                    <div
                      key={`${question.questionId ?? question.id ?? index}`}
                      className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm transition hover:shadow-md"
                    >

                      <div className="p-5 sm:p-6">

                        {/* QUESTION HEADER */}

                        <div className="flex items-center justify-between gap-3">

                          <div className="flex items-center gap-3">

                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50">

                              <FiXCircle className="text-lg text-red-500" />

                            </div>

                            <span className="font-bold text-gray-800">
                              Question {index + 1}
                            </span>

                          </div>

                          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-500">
                            Wrong
                          </span>

                        </div>

                        {/* QUESTION */}

                        <h3 className="mt-5 text-lg font-semibold leading-relaxed text-gray-800">
                          {getQuestionText(question)}
                        </h3>

                        {/* ANSWERS */}

                        <div className="mt-5 grid gap-4 md:grid-cols-2">

                          {/* STUDENT */}

                          <div className="rounded-2xl border border-red-100 bg-red-50/50 p-4">

                            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-red-500">
                              Your Answer
                            </p>

                            <p className="font-semibold text-gray-700">
                              {studentAnswer}
                            </p>

                          </div>

                          {/* CORRECT */}

                          <div className="rounded-2xl border border-green-100 bg-green-50/50 p-4">

                            <div className="mb-2 flex items-center gap-2">

                              <FiCheckCircle className="text-green-600" />

                              <p className="text-xs font-bold uppercase tracking-wide text-green-600">
                                Correct Answer
                              </p>

                            </div>

                            <p className="font-semibold text-gray-700">
                              {correctAnswer}
                            </p>

                          </div>

                        </div>

                        {/* =================================================
                            OPTIONS
                        ================================================== */}

                        {(question.optionA ||
                          question.optionB ||
                          question.optionC ||
                          question.optionD) && (

                          <div className="mt-6">

                            <p className="mb-3 text-sm font-bold text-gray-700">
                              Options
                            </p>

                            <div className="grid gap-2">

                              {[
                                question.optionA,
                                question.optionB,
                                question.optionC,
                                question.optionD,
                              ]
                                .filter(Boolean)
                                .map(
                                  (
                                    option,
                                    optionIndex
                                  ) => {

                                    const isCorrectOption =
                                      normalizeAnswer(
                                        option
                                      ) ===
                                      normalizeAnswer(
                                        correctAnswer
                                      );

                                    const isStudentOption =
                                      normalizeAnswer(
                                        option
                                      ) ===
                                      normalizeAnswer(
                                        studentAnswer
                                      );

                                    return (
                                      <div
                                        key={optionIndex}
                                        className={`rounded-xl border p-3.5 transition ${
                                          isCorrectOption
                                            ? "border-green-200 bg-green-50"
                                            : isStudentOption
                                            ? "border-red-200 bg-red-50"
                                            : "border-gray-100 bg-gray-50"
                                        }`}
                                      >

                                        <div className="flex items-center justify-between gap-3">

                                          <span className="text-sm font-medium text-gray-700">
                                            {option}
                                          </span>

                                          {isCorrectOption && (
                                            <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">
                                              Correct
                                            </span>
                                          )}

                                          {!isCorrectOption &&
                                            isStudentOption && (
                                              <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-600">
                                                Your Answer
                                              </span>
                                            )}

                                        </div>

                                      </div>
                                    );
                                  }
                                )}

                            </div>

                          </div>
                        )}

                        {/* =================================================
                            EXPLANATION
                        ================================================== */}

                        {question.explanation && (
                          <div className="mt-6 rounded-2xl border border-purple-100 bg-purple-50/60 p-4">

                            <p className="mb-2 text-sm font-bold text-purple-700">
                              Explanation
                            </p>

                            <p className="text-sm leading-relaxed text-gray-600">
                              {question.explanation}
                            </p>

                          </div>
                        )}

                        {/* =================================================
                            TOPIC
                        ================================================== */}

                        {(question.topic ||
                          question.subtopicId ||
                          question.difficulty) && (

                          <div className="mt-5 flex flex-wrap gap-2">

                            {question.topic && (
                              <span className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700">
                                Topic: {question.topic}
                              </span>
                            )}

                            {question.subtopicId && (
                              <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600">
                                Subtopic: {question.subtopicId}
                              </span>
                            )}

                            {question.difficulty && (
                              <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium capitalize text-gray-600">
                                {question.difficulty}
                              </span>
                            )}

                          </div>
                        )}

                      </div>
                    </div>
                  );
                }
              )}

            </div>

          </div>
        )}

        {/* =====================================================
            PERFECT SCORE
        ====================================================== */}

        {wrongAnswers.length === 0 && (
          <div className="mt-10 rounded-3xl border border-green-100 bg-green-50/60 p-8 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">

              <FiCheckCircle className="text-4xl text-green-500" />

            </div>

            <h2 className="mt-4 text-2xl font-bold text-gray-800">
              Perfect Score!
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              You answered all questions correctly.
            </p>

          </div>
        )}

        {/* =====================================================
            ACTIONS
        ====================================================== */}

        <div className="mt-10 flex flex-col justify-center gap-3 pb-8 sm:flex-row">

          <Link
            to="/student/quizzes"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-6 py-3 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
          >
            <FiArrowLeft />
            Back to Quizzes
          </Link>

          <Link
            to="/student/lessons"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-purple-200 transition hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-lg"
          >
            Continue Learning
            <FiArrowRight />
          </Link>

        </div>

      </div>

    </div>
  );
};

export default QuizResult;