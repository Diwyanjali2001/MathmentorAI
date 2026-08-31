import { useEffect, useState } from "react";
import {
  FiEye,
  FiUser,
  FiRefreshCw,
} from "react-icons/fi";

import userService from "../../services/userService";
import progressService from "../../services/progressService";
import reportService from "../../services/reportService";

const StudentTable = ({ onView }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError("");

      // Get all users
      const usersResponse = await userService.getUsers();

      // Handle different possible response structures
      const users =
        Array.isArray(usersResponse)
          ? usersResponse
          : usersResponse?.data ||
            usersResponse?.content ||
            usersResponse?.users ||
            [];

      // Only students
      const studentUsers = users.filter(
        (user) =>
          user.role?.toLowerCase() === "student" ||
          user.userRole?.toLowerCase() === "student" ||
          user.roles?.some?.(
            (role) =>
              String(role).toLowerCase() === "student"
          )
      );

      // If backend already returns only students
      const finalUsers =
        studentUsers.length > 0
          ? studentUsers
          : users;

      // Get progress for each student
      const studentsWithProgress = await Promise.all(
        finalUsers.map(async (student) => {
          let progress = 0;
          let averageScore = 0;

          try {
            const progressResponse =
              await progressService.getProgress();

            if (Array.isArray(progressResponse)) {
              const studentProgress =
                progressResponse.find(
                  (item) =>
                    String(item.userId) ===
                    String(student.id)
                );

              progress =
                studentProgress?.progressPercentage ??
                studentProgress?.progress ??
                studentProgress?.percentage ??
                0;
            } else if (progressResponse) {
              progress =
                progressResponse.progressPercentage ??
                progressResponse.progress ??
                progressResponse.percentage ??
                0;
            }
          } catch (progressError) {
            console.error(
              "Progress error:",
              progressError
            );
          }

          try {
            const reportResponse =
              await reportService.getStudentReport(
                student.id
              );

            const report =
              reportResponse?.data ||
              reportResponse;

            averageScore =
              report?.averageScore ??
              report?.averagePercentage ??
              report?.overallScore ??
              report?.score ??
              0;
          } catch (reportError) {
            console.error(
              "Report error:",
              reportError
            );
          }

          return {
            ...student,
            progress: Number(progress) || 0,
            averageScore:
              Number(averageScore) || 0,
          };
        })
      );

      setStudents(studentsWithProgress);
    } catch (err) {
      console.error("Failed to load students:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load students."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-xl font-bold">
            Students
          </h2>

          <p className="text-sm text-base-content/60">
            View student learning progress and performance.
          </p>
        </div>

        <button
          type="button"
          onClick={loadStudents}
          className="btn btn-sm btn-outline gap-2"
        >
          <FiRefreshCw />
          Refresh
        </button>

      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">

        <table className="table">

          <thead>
            <tr>
              <th>Student</th>
              <th>Email</th>
              <th>Grade</th>
              <th>Progress</th>
              <th>Average Score</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {students.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="py-10 text-center text-base-content/60"
                >
                  No students found.
                </td>
              </tr>
            ) : (
              students.map((student) => {

                const name =
                  student.name ||
                  student.fullName ||
                  `${student.firstName || ""} ${
                    student.lastName || ""
                  }`.trim() ||
                  "Student";

                const email =
                  student.email || "No email";

                const grade =
                  student.grade ||
                  student.gradeName ||
                  "-";

                const progress =
                  Math.min(
                    100,
                    Math.max(
                      0,
                      Number(student.progress) || 0
                    )
                  );

                const averageScore =
                  Math.min(
                    100,
                    Math.max(
                      0,
                      Number(student.averageScore) || 0
                    )
                  );

                return (
                  <tr key={student.id}>

                    {/* Student */}
                    <td>
                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                          <FiUser className="text-primary" />
                        </div>

                        <span className="font-medium">
                          {name}
                        </span>

                      </div>
                    </td>

                    {/* Email */}
                    <td>
                      {email}
                    </td>

                    {/* Grade */}
                    <td>
                      Grade {grade}
                    </td>

                    {/* Progress */}
                    <td>

                      <div className="w-36">

                        <progress
                          className="progress progress-primary w-full"
                          value={progress}
                          max="100"
                        />

                        <span className="text-xs text-base-content/60">
                          {progress}%
                        </span>

                      </div>

                    </td>

                    {/* Average Score */}
                    <td>
                      <span className="font-semibold">
                        {averageScore}%
                      </span>
                    </td>

                    {/* Action */}
                    <td>

                      <button
                        type="button"
                        onClick={() =>
                          onView?.(student)
                        }
                        className="btn btn-sm btn-ghost gap-2"
                      >
                        <FiEye />
                        View
                      </button>

                    </td>

                  </tr>
                );
              })
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default StudentTable;