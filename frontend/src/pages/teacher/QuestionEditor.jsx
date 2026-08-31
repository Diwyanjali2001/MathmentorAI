import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import { toast } from "react-hot-toast";
import quizService from "../../services/quizService";

const ManageQuizzes = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  // Load quizzes from backend
  const loadQuizzes = async () => {
    try {
      setLoading(true);

      const data = await quizService.getAll();

      setQuizzes(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load quizzes:", error);
      toast.error("Failed to load quizzes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  // Delete quiz
  const handleDelete = async (quizId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this quiz?"
    );

    if (!confirmed) return;

    try {
      setDeleting(quizId);

      await quizService.delete(quizId);

      setQuizzes((prev) =>
        prev.filter((quiz) => quiz.id !== quizId)
      );

      toast.success("Quiz deleted successfully.");
    } catch (error) {
      console.error("Failed to delete quiz:", error);
      toast.error("Failed to delete quiz.");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="p-6">

      {/* Header */}
      <div className="mb-6 flex flex-wrap justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">
            Manage Quizzes
          </h1>

          <p className="text-base-content/60">
            Create and manage mathematics quizzes.
          </p>
        </div>

        <Link
          to="/teacher/quizzes/create"
          className="btn btn-primary"
        >
          <FiPlus />
          Create Quiz
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-base-300 bg-base-100">

        <table className="table">

          <thead>
            <tr>
              <th>Quiz</th>
              <th>Grade</th>
              <th>Questions</th>
              <th>Difficulty</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {/* Loading */}
            {loading ? (
              <tr>
                <td
                  colSpan="5"
                  className="py-10 text-center"
                >
                  <span className="loading loading-spinner loading-md"></span>
                  <p className="mt-2 text-sm text-base-content/60">
                    Loading quizzes...
                  </p>
                </td>
              </tr>
            ) : quizzes.length === 0 ? (

              /* Empty */
              <tr>
                <td
                  colSpan="5"
                  className="py-10 text-center text-base-content/60"
                >
                  No quizzes found.
                </td>
              </tr>

            ) : (

              /* Quiz list */
              quizzes.map((quiz) => (
                <tr key={quiz.id}>

                  <td>
                    <div>
                      <p className="font-semibold">
                        {quiz.title}
                      </p>

                      {quiz.description && (
                        <p className="text-sm text-base-content/60">
                          {quiz.description}
                        </p>
                      )}
                    </div>
                  </td>

                  <td>
                    Grade {quiz.grade}
                  </td>

                  <td>
                    {quiz.questions?.length ?? quiz.questionCount ?? 0}
                  </td>

                  <td>
                    <span className="badge badge-outline">
                      {quiz.difficulty || "N/A"}
                    </span>
                  </td>

                  <td>
                    <div className="flex gap-2">

                      {/* Edit */}
                      <Link
                        to={`/teacher/quizzes/edit/${quiz.id}`}
                        className="btn btn-sm btn-outline"
                        title="Edit Quiz"
                      >
                        <FiEdit2 />
                      </Link>

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => handleDelete(quiz.id)}
                        disabled={deleting === quiz.id}
                        className="btn btn-sm btn-error btn-outline"
                        title="Delete Quiz"
                      >
                        {deleting === quiz.id ? (
                          <span className="loading loading-spinner loading-xs"></span>
                        ) : (
                          <FiTrash2 />
                        )}
                      </button>

                    </div>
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

export default ManageQuizzes;