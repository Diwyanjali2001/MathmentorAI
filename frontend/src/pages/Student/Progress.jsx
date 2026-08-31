import { useEffect } from "react";
import {
  FiTrendingUp,
  FiBookOpen,
  FiCheckCircle,
  FiTarget,
  FiAlertCircle,
} from "react-icons/fi";

import progressStore from "../../store/progressStore";

const StudentProgress = () => {
  const {
    progress,
    summary,
    loading,
    error,
    fetchProgress,
    fetchSummary,
  } = progressStore();

  useEffect(() => {
    fetchProgress();
    fetchSummary();
  }, [fetchProgress, fetchSummary]);

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-purple-50/30">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-purple-600" />

          <p className="mt-3 text-sm text-gray-500">
            Loading your progress...
          </p>
        </div>
      </div>
    );
  }

  // =========================================================
  // SUMMARY VALUES
  // =========================================================

  const overallScore = summary?.overallScore ?? 0;
  const completedLessons = summary?.completedLessons ?? 0;
  const completedQuizzes = summary?.completedQuizzes ?? 0;
  const learningProgress = summary?.progressPercentage ?? 0;

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="min-h-full bg-purple-50/30 p-4 sm:p-6 lg:p-8">

      <div className="mx-auto max-w-7xl">

        {/* ===================================================
            HEADER
        =================================================== */}

        <div className="mb-7">

          <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
            My Progress
          </h1>

          <p className="mt-1 text-sm text-gray-500 sm:text-base">
            Track your mathematics learning progress and performance.
          </p>

        </div>

        {/* ===================================================
            ERROR
        =================================================== */}

        {error && (
          <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 p-4">

            <div className="flex items-start gap-3">

              <FiAlertCircle className="mt-0.5 text-xl text-red-500" />

              <div>
                <h3 className="font-semibold text-red-700">
                  Unable to load progress
                </h3>

                <p className="mt-1 text-sm text-red-600">
                  {error}
                </p>
              </div>

            </div>

          </div>
        )}

        {/* ===================================================
            SUMMARY CARDS
        =================================================== */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {/* Overall Score */}

          <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-medium text-gray-500">
                  Overall Score
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-800">
                  {overallScore}%
                </h2>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
                <FiTrendingUp className="text-xl text-purple-600" />
              </div>

            </div>

            <progress
              className="progress mt-4 w-full [--progress-color:#9333ea]"
              value={overallScore}
              max="100"
            />

          </div>

          {/* Lessons */}

          <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-medium text-gray-500">
                  Lessons Completed
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-800">
                  {completedLessons}
                </h2>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100">
                <FiBookOpen className="text-xl text-violet-600" />
              </div>

            </div>

            <p className="mt-4 text-xs text-gray-400">
              Completed mathematics lessons
            </p>

          </div>

          {/* Quizzes */}

          <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-medium text-gray-500">
                  Quizzes Completed
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-800">
                  {completedQuizzes}
                </h2>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-fuchsia-100">
                <FiCheckCircle className="text-xl text-fuchsia-600" />
              </div>

            </div>

            <p className="mt-4 text-xs text-gray-400">
              Mathematics quizzes completed
            </p>

          </div>

          {/* Learning Progress */}

          <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-medium text-gray-500">
                  Learning Progress
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-800">
                  {learningProgress}%
                </h2>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
                <FiTarget className="text-xl text-purple-600" />
              </div>

            </div>

            <progress
              className="progress mt-4 w-full [--progress-color:#8b5cf6]"
              value={learningProgress}
              max="100"
            />

          </div>

        </div>

        {/* ===================================================
            TOPIC PROGRESS
        =================================================== */}

        <div className="mt-6 rounded-2xl border border-purple-100 bg-white shadow-sm">

          <div className="border-b border-purple-50 px-5 py-5 sm:px-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100">
                <FiTarget className="text-lg text-purple-600" />
              </div>

              <div>

                <h2 className="text-lg font-bold text-gray-800">
                  Learning Progress
                </h2>

                <p className="text-sm text-gray-500">
                  Your progress across mathematics topics.
                </p>

              </div>

            </div>

          </div>

          {/* =================================================
              TABLE
          ================================================= */}

          {progress?.length > 0 ? (

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>

                  <tr className="border-b border-purple-50 bg-purple-50/40">

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Topic
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Score
                    </th>

                    <th className="min-w-[220px] px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Progress
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Status
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {progress.map((item, index) => {

                    const score =
                      item.score ??
                      item.percentage ??
                      item.progress ??
                      0;

                    let status = "Weak";

                    if (score >= 70) {
                      status = "Excellent";
                    } else if (score >= 60) {
                      status = "Good";
                    } else if (score >= 50) {
                      status = "Medium";
                    }

                    const statusStyle =
                      status === "Excellent"
                        ? "bg-green-50 text-green-700 border-green-100"
                        : status === "Good"
                        ? "bg-blue-50 text-blue-700 border-blue-100"
                        : status === "Medium"
                        ? "bg-yellow-50 text-yellow-700 border-yellow-100"
                        : "bg-red-50 text-red-600 border-red-100";

                    const topicName =
                      item.topicName ||
                      item.topic?.name ||
                      item.topic ||
                      "Mathematics";

                    return (
                      <tr
                        key={item.id || index}
                        className="border-b border-purple-50 last:border-0 hover:bg-purple-50/30"
                      >

                        {/* Topic */}

                        <td className="px-5 py-5">

                          <div className="flex items-center gap-3">

                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-100">
                              <FiBookOpen className="text-sm text-purple-600" />
                            </div>

                            <span className="font-semibold text-gray-700">
                              {topicName}
                            </span>

                          </div>

                        </td>

                        {/* Score */}

                        <td className="px-5 py-5">

                          <span className="font-bold text-gray-800">
                            {score}%
                          </span>

                        </td>

                        {/* Progress */}

                        <td className="px-5 py-5">

                          <div className="flex items-center gap-3">

                            <progress
                              className="progress h-2 flex-1 [--progress-color:#9333ea]"
                              value={score}
                              max="100"
                            />

                            <span className="w-10 text-right text-xs font-semibold text-gray-500">
                              {score}%
                            </span>

                          </div>

                        </td>

                        {/* Status */}

                        <td className="px-5 py-5">

                          <span
                            className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle}`}
                          >
                            {status}
                          </span>

                        </td>

                      </tr>
                    );
                  })}

                </tbody>

              </table>

            </div>

          ) : (

            /* =================================================
               EMPTY STATE
            ================================================= */

            <div className="px-5 py-14 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-50">

                <FiBookOpen className="text-2xl text-purple-400" />

              </div>

              <h3 className="mt-4 font-semibold text-gray-700">
                No progress data yet
              </h3>

              <p className="mx-auto mt-1 max-w-md text-sm text-gray-500">
                Complete lessons and quizzes to start building
                your mathematics progress.
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
};

export default StudentProgress;