import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";

import LessonForm from "../../components/teacher/LessonForm";
import lessonService from "../../services/lessonService";

const EditLesson = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ================================
  // GET LESSON
  // ================================

  useEffect(() => {
    const loadLesson = async () => {
      try {
        setLoading(true);

        const data = await lessonService.getById(id);

        setLesson(data);
      } catch (error) {
        console.error("Load Lesson Error:", error);

        toast.error(
          error.response?.data?.message ||
            error.response?.data?.error ||
            "Failed to load lesson."
        );
      } finally {
        setLoading(false);
      }
    };

    loadLesson();
  }, [id]);

  // ================================
  // UPDATE LESSON
  // ================================

  const handleUpdateLesson = async (formData) => {
    try {
      setSaving(true);

      await lessonService.update(id, formData);

      toast.success("Lesson updated successfully!");

      navigate("/teacher/lessons");
    } catch (error) {
      console.error("Update Lesson Error:", error);

      toast.error(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to update lesson."
      );
    } finally {
      setSaving(false);
    }
  };

  // ================================
  // LOADING
  // ================================

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  // ================================
  // ERROR
  // ================================

  if (!lesson) {
    return (
      <div className="p-6">
        <div className="alert alert-error">
          <span>Lesson not found.</span>
        </div>
      </div>
    );
  }

  // ================================
  // PAGE
  // ================================

  return (
    <div className="p-6">

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Edit Lesson
        </h1>

        <p className="mt-1 text-base-content/60">
          Update the mathematics lesson.
        </p>
      </div>

      <LessonForm
        initialData={lesson}
        editMode
        lessonId={id}
        onSubmit={handleUpdateLesson}
        loading={saving}
      />

    </div>
  );
};

export default EditLesson;