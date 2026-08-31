import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import reportService from "../../services/reportService";

const StudentProgress = () => {
  const { id } = useParams();

  const [report, setReport] = useState(null);
  const [weakTopics, setWeakTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadStudentProgress = async () => {
    try {
      setLoading(true);

      const [reportData, weakTopicsData] = await Promise.all([
        reportService.getStudentReport(id),
        reportService.getStudentWeakTopics(id),
      ]);

      setReport(reportData);
      setWeakTopics(
        Array.isArray(weakTopicsData)
          ? weakTopicsData
          : []
      );
    } catch (error) {
      console.error(
        "Failed to load student progress:",
        error
      );

      toast.error("Failed to load student progress.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadStudentProgress();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Student Progress
        </h1>

        <p className="mt-1 text-base-content/60">
          Student ID: {id}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-5 md:grid-cols-3">

        {/* Overall Score */}
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">
              Overall Score
            </h2>

            <p className="text-4xl font-bold text-primary">
              {report?.averageScore ?? 0}%
            </p>
          </div>
        </div>

        {/* Lessons */}
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">
              Lessons Completed
            </h2>

            <p className="text-4xl font-bold">
              {report?.lessonsCompleted ?? 0}
            </p>
          </div>
        </div>

        {/* Quizzes */}
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">
              Quizzes Completed
            </h2>

            <p className="text-4xl font-bold">
              {report?.quizzesCompleted ?? 0}
            </p>
          </div>
        </div>

      </div>

      {/* Weak Topics */}
      <div className="card mt-6 border border-base-300 bg-base-100 shadow-sm">

        <div className="card-body">

          <h2 className="card-title">
            Weak Areas
          </h2>

          <p className="text-sm text-base-content/60">
            Topics that need improvement based on the
            student's learning performance.
          </p>

          {weakTopics.length === 0 ? (

            <p className="mt-4 text-base-content/60">
              No weak areas found.
            </p>

          ) : (

            weakTopics.map((item, index) => {

              const topic =
                item.topicName ||
                item.topic?.name ||
                item.subtopicName ||
                item.subtopic?.name ||
                `Topic ${index + 1}`;

              const score =
                item.score ??
                item.averageScore ??
                item.percentage ??
                0;

              return (
                <div
                  key={item.id || index}
                  className="mt-4"
                >
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">
                      {topic}
                    </span>

                    <span>
                      {score}%
                    </span>
                  </div>

                  <progress
                    className="progress progress-primary w-full"
                    value={score}
                    max="100"
                  />
                </div>
              );
            })

          )}

        </div>

      </div>

    </div>
  );
};

export default StudentProgress;