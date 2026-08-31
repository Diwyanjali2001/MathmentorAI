import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiEdit2,
  FiTrash2,
  FiPlus,
} from "react-icons/fi";
import { toast } from "react-hot-toast";

import lessonService from "../../services/lessonService";

const ManageLessons = () => {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  // =====================================================
  // LOAD LESSONS
  // =====================================================

  const loadLessons = async () => {
    try {
      setLoading(true);

      const data = await lessonService.getAll();

      setLessons(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Load Lessons Error:", error);

      toast.error(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to load lessons."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLessons();
  }, []);

  // =====================================================
  // DELETE LESSON
  // =====================================================

  const handleDelete = async (lessonId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this lesson?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setDeletingId(lessonId);

      await lessonService.delete(lessonId);

      toast.success(
        "Lesson deleted successfully."
      );

      // Backend eken delete una passe UI update
      setLessons((currentLessons) =>
        currentLessons.filter(
          (lesson) =>
            (lesson.id ?? lesson.lessonId) !==
            lessonId
        )
      );
    } catch (error) {
      console.error(
        "Delete Lesson Error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to delete lesson."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="p-6">

      {/* HEADER */}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

        <div>
          <h1 className="text-3xl font-bold">
            Manage Lessons
          </h1>

          <p className="text-base-content/60">
            Create, edit and manage mathematics
            lessons.
          </p>
        </div>

        <Link
          to="/teacher/lessons/create"
          className="btn btn-primary"
        >
          <FiPlus />
          Create Lesson
        </Link>

      </div>

      {/* TABLE */}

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

            {lessons.length === 0 ? (

              <tr>
                <td
                  colSpan="4"
                  className="py-10 text-center text-base-content/60"
                >
                  No lessons found.
                </td>
              </tr>

            ) : (

              lessons.map((lesson) => {

                const lessonId =
                  lesson.id ??
                  lesson.lessonId;

                const title =
                  lesson.title ||
                  lesson.name ||
                  "Untitled Lesson";

                const grade =
                  lesson.grade ||
                  lesson.gradeLevel ||
                  "-";

                const status =
                  lesson.status ||
                  (lesson.published
                    ? "Published"
                    : "Draft");

                return (
                  <tr key={lessonId}>

                    {/* LESSON */}

                    <td className="font-semibold">
                      {title}
                    </td>

                    {/* GRADE */}

                    <td>
                      {typeof grade === "object"
                        ? grade.name ||
                          grade.grade ||
                          "-"
                        : `Grade ${grade
                            .toString()
                            .replace(
                              /^Grade\s*/i,
                              ""
                            )}`}
                    </td>

                    {/* STATUS */}

                    <td>
                      <span
                        className={`badge ${
                          status
                            .toString()
                            .toLowerCase() ===
                          "published"
                            ? "badge-success"
                            : "badge-warning"
                        }`}
                      >
                        {status}
                      </span>
                    </td>

                    {/* ACTIONS */}

                    <td>
                      <div className="flex gap-2">

                        {/* EDIT */}

                        <Link
                          to={`/teacher/lessons/edit/${lessonId}`}
                          className="btn btn-sm btn-outline"
                          title="Edit Lesson"
                        >
                          <FiEdit2 />
                        </Link>

                        {/* DELETE */}

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(
                              lessonId
                            )
                          }
                          disabled={
                            deletingId ===
                            lessonId
                          }
                          className="btn btn-sm btn-error btn-outline"
                          title="Delete Lesson"
                        >
                          {deletingId ===
                          lessonId ? (
                            <span className="loading loading-spinner loading-xs" />
                          ) : (
                            <FiTrash2 />
                          )}
                        </button>

                      </div>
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

export default ManageLessons;