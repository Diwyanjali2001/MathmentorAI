import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiEye } from "react-icons/fi";
import { toast } from "react-hot-toast";
import userService from "../../services/userService";

const StudentRecords = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadStudents = async () => {
    try {
      setLoading(true);

      const data = await userService.getUsers();

      // Only students
      const studentUsers = Array.isArray(data)
        ? data.filter(
            (user) =>
              user.role?.toLowerCase() === "student"
          )
        : [];

      setStudents(studentUsers);
    } catch (error) {
      console.error("Failed to load students:", error);
      toast.error("Failed to load students.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <div className="p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Student Records
        </h1>

        <p className="mt-1 text-base-content/60">
          View and monitor student learning records.
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-base-300 bg-base-100">

        <table className="table">

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Grade</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {loading ? (
              <tr>
                <td
                  colSpan="4"
                  className="py-10 text-center"
                >
                  <span className="loading loading-spinner loading-md"></span>

                  <p className="mt-2 text-sm text-base-content/60">
                    Loading students...
                  </p>
                </td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="py-10 text-center text-base-content/60"
                >
                  No students found.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>

                  <td className="font-semibold">
                    {student.name ||
                      student.fullName ||
                      "Unknown Student"}
                  </td>

                  <td>
                    {student.email || "-"}
                  </td>

                  <td>
                    {student.grade
                      ? `Grade ${student.grade}`
                      : "-"}
                  </td>

                  <td>
                    <Link
                      to={`/teacher/students/${student.id}/progress`}
                      className="btn btn-sm btn-primary"
                    >
                      <FiEye />
                      View
                    </Link>
                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default StudentRecords;