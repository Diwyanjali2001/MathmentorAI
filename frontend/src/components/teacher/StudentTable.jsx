import {
  FiEye,
  FiUser,
} from "react-icons/fi";

const StudentTable = ({
  students = [],
  onView,
}) => {
  return (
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
            students.map((student) => (
              <tr key={student.id}>

                <td>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                      <FiUser className="text-primary" />
                    </div>

                    <span className="font-medium">
                      {student.name}
                    </span>
                  </div>
                </td>

                <td>{student.email}</td>

                <td>
                  Grade {student.grade}
                </td>

                <td>
                  <div className="w-32">
                    <progress
                      className="progress progress-primary w-full"
                      value={student.progress || 0}
                      max="100"
                    ></progress>

                    <span className="text-xs">
                      {student.progress || 0}%
                    </span>
                  </div>
                </td>

                <td>
                  {student.averageScore || 0}%
                </td>

                <td>
                  <button
                    onClick={() => onView?.(student)}
                    className="btn btn-sm btn-ghost"
                  >
                    <FiEye />
                    View
                  </button>
                </td>

              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
};

export default StudentTable;