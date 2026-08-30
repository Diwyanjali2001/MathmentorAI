import { Link } from "react-router-dom";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import { toast } from "react-hot-toast";

const ManageLessons = () => {
  const lessons = [
    { id: 1, title: "Algebra", grade: "Grade 8", status: "Published" },
    { id: 2, title: "Geometry", grade: "Grade 9", status: "Published" },
    { id: 3, title: "Fractions", grade: "Grade 7", status: "Draft" },
  ];

  const handleDelete = () => {
    toast.success("Lesson deleted successfully.");
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Manage Lessons</h1>
          <p className="text-base-content/60">
            Create, edit and manage mathematics lessons.
          </p>
        </div>

        <Link to="/teacher/lessons/create" className="btn btn-primary">
          <FiPlus />
          Create Lesson
        </Link>
      </div>

      <div className="overflow-x-auto rounded-xl border border-base-300 bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>Lesson</th>
              <th>Grade</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {lessons.map((lesson) => (
              <tr key={lesson.id}>
                <td className="font-semibold">{lesson.title}</td>
                <td>{lesson.grade}</td>
                <td>
                  <span
                    className={`badge ${
                      lesson.status === "Published"
                        ? "badge-success"
                        : "badge-warning"
                    }`}
                  >
                    {lesson.status}
                  </span>
                </td>

                <td>
                  <div className="flex gap-2">
                    <Link
                      to={`/teacher/lessons/edit/${lesson.id}`}
                      className="btn btn-sm btn-outline"
                    >
                      <FiEdit2 />
                    </Link>

                    <button
                      onClick={handleDelete}
                      className="btn btn-sm btn-error btn-outline"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageLessons;