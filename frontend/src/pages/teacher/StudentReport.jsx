import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import reportService from "../../services/reportService";

const StudentReport = () => {
  const { id } = useParams();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setLoading(true);

        const data = await reportService.getStudentReport(id);

        setReport(data);
      } catch (error) {
        console.error("Failed to load student report:", error);

        toast.error("Failed to load student report.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchReport();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex min-h-40 items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="p-6">
        <h1 className="text-3xl font-bold">
          Student Report
        </h1>

        <p className="mt-4 text-error">
          No report data found.
        </p>
      </div>
    );
  }

  // Backend response eka anuwa meka adjust karanna puluwan
  const topics = report.topics || report.topicPerformance || [];

  return (
    <div className="p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Student Report
        </h1>

        <p className="mt-1 text-base-content/60">
          Detailed performance report for student {id}.
        </p>
      </div>

      {/* Performance Summary */}
      <div className="grid gap-5 md:grid-cols-3">

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">
              Overall Score
            </h2>

            <p className="text-4xl font-bold text-primary">
              {report.overallScore ?? report.averageScore ?? 0}%
            </p>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">
              Lessons Completed
            </h2>

            <p className="text-4xl font-bold">
              {report.lessonsCompleted ?? 0}
            </p>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">
              Quizzes Completed
            </h2>

            <p className="text-4xl font-bold">
              {report.quizzesCompleted ?? 0}
            </p>
          </div>
        </div>

      </div>

      {/* Topic Performance */}
      <div className="card mt-6 border border-base-300 bg-base-100 shadow-sm">

        <div className="card-body">

          <h2 className="card-title">
            Performance Summary
          </h2>

          {topics.length === 0 ? (
            <p className="py-6 text-center text-base-content/60">
              No topic performance data available.
            </p>
          ) : (
            <div className="overflow-x-auto">

              <table className="table">

                <thead>
                  <tr>
                    <th>Topic</th>
                    <th>Score</th>
                    <th>Performance</th>
                  </tr>
                </thead>

                <tbody>
                  {topics.map((topic, index) => {
                    const score =
                      topic.score ??
                      topic.averageScore ??
                      topic.percentage ??
                      0;

                    let performance = "Weak";
                    let badgeClass = "badge-error";

                    if (score >= 70) {
                      performance = "Excellent";
                      badgeClass = "badge-success";
                    } else if (score >= 60) {
                      performance = "Good";
                      badgeClass = "badge-success";
                    } else if (score >= 50) {
                      performance = "Medium";
                      badgeClass = "badge-warning";
                    }

                    return (
                      <tr key={topic.id || index}>

                        <td className="font-semibold">
                          {topic.topicName ||
                            topic.topic ||
                            topic.name ||
                            "Unknown Topic"}
                        </td>

                        <td>
                          {score}%
                        </td>

                        <td>
                          <span
                            className={`badge ${badgeClass}`}
                          >
                            {performance}
                          </span>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>

              </table>

            </div>
          )}

        </div>
      </div>

    </div>
  );
};

export default StudentReport;