import { Link } from "react-router-dom";
import { FiEye } from "react-icons/fi";

const StudentRecords = () => {
  const students = [
    { id: 1, name: "Student One", email: "student1@example.com", grade: 8 },
    { id: 2, name: "Student Two", email: "student2@example.com", grade: 9 },
    { id: 3, name: "Student Three", email: "student3@example.com", grade: 10 },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Student Records</h1>

      <p className="mt-1 text-base-content/60">
        View and monitor student learning records.
      </p>

      <div className="mt-6 overflow-x-auto rounded-xl border border-base-300 bg-base-100">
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
            {students.map((student) => (
              <tr key={student.id}>
                <td className="font-semibold">{student.name}</td>
                <td>{student.email}</td>
                <td>Grade {student.grade}</td>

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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentRecords;