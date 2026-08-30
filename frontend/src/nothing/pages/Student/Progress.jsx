import { useEffect } from "react";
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

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-base-content">
          My Progress
        </h1>

        <p className="mt-1 text-base-content/60">
          Track your mathematics learning progress and performance.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Overall Score
            </p>

            <h2 className="text-3xl font-bold">
              {summary?.overallScore ?? 0}%
            </h2>
          </div>
        </div>

        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Lessons Completed
            </p>

            <h2 className="text-3xl font-bold">
              {summary?.completedLessons ?? 0}
            </h2>
          </div>
        </div>

        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Quizzes Completed
            </p>

            <h2 className="text-3xl font-bold">
              {summary?.completedQuizzes ?? 0}
            </h2>
          </div>
        </div>

        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Learning Progress
            </p>

            <h2 className="text-3xl font-bold">
              {summary?.progressPercentage ?? 0}%
            </h2>
          </div>
        </div>

      </div>

      {/* Progress Section */}
      <div className="card bg-base-100 shadow-md">
        <div className="card-body">

          <h2 className="card-title">
            Learning Progress
          </h2>

          {progress?.length > 0 ? (
            <div className="overflow-x-auto">

              <table className="table">

                <thead>
                  <tr>
                    <th>Topic</th>
                    <th>Score</th>
                    <th>Progress</th>
                    <th>Status</th>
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

                    return (
                      <tr key={item.id || index}>

                        <td>
                          {item.topicName ||
                            item.topic?.name ||
                            item.topic ||
                            "Mathematics"}
                        </td>

                        <td>
                          {score}%
                        </td>

                        <td className="min-w-[180px]">
                          <progress
                            className="progress progress-primary w-full"
                            value={score}
                            max="100"
                          ></progress>
                        </td>

                        <td>
                          <span className="badge badge-outline">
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
            <div className="py-10 text-center">
              <p className="text-base-content/60">
                No progress data available yet.
              </p>

              <p className="mt-1 text-sm text-base-content/40">
                Complete lessons and quizzes to see your progress.
              </p>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};

export default StudentProgress;