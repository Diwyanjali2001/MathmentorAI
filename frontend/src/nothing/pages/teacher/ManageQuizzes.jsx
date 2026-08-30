import { Link } from "react-router-dom";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import { toast } from "react-hot-toast";

const ManageQuizzes = () => {
  const quizzes = [
    { id: 1, title: "Algebra Quiz", grade: "Grade 8", questions: 10 },
    { id: 2, title: "Geometry Quiz", grade: "Grade 9", questions: 15 },
    { id: 3, title: "Fractions Quiz", grade: "Grade 7", questions: 12 },
  ];

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Manage Quizzes</h1>
          <p className="text-base-content/60">
            Create and manage mathematics quizzes.
          </p>
        </div>

        <Link to="/teacher/quizzes/create" className="btn btn-primary">
          <FiPlus />
          Create Quiz
        </Link>
      </div>

      <div className="overflow-x-auto rounded-xl border border-base-300 bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>Quiz</th>
              <th>Grade</th>
              <th>Questions</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {quizzes.map((quiz) => (
              <tr key={quiz.id}>
                <td className="font-semibold">{quiz.title}</td>
                <td>{quiz.grade}</td>
                <td>{quiz.questions}</td>

                <td>
                  <div className="flex gap-2">
                    <Link
                      to={`/teacher/quizzes/edit/${quiz.id}`}
                      className="btn btn-sm btn-outline"
                    >
                      <FiEdit2 />
                    </Link>

                    <button
                      onClick={() => toast.success("Quiz deleted.")}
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

export default ManageQuizzes;