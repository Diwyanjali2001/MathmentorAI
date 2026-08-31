import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";

import QuizForm from "../../components/teacher/QuizForm";
import quizService from "../../services/quizService";

const EditQuiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // =========================================
  // LOAD QUIZ
  // =========================================

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        setLoading(true);

        const data = await quizService.getById(id);

        setQuiz(data);
      } catch (error) {
        console.error("Load Quiz Error:", error);

        toast.error(
          error.response?.data?.message ||
            error.response?.data?.error ||
            "Failed to load quiz."
        );
      } finally {
        setLoading(false);
      }
    };

    loadQuiz();
  }, [id]);

  // =========================================
  // UPDATE QUIZ
  // =========================================

  const handleUpdateQuiz = async (formData) => {
    try {
      setSaving(true);

      const data = {
        title: formData.title,
        description: formData.description,
        grade: formData.grade,
        topic: formData.topic,
        duration: formData.duration
          ? Number(formData.duration)
          : null,
        difficulty: formData.difficulty,
      };

      await quizService.update(id, data);

      toast.success("Quiz updated successfully!");

      navigate("/teacher/quizzes");
    } catch (error) {
      console.error("Update Quiz Error:", error);

      toast.error(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to update quiz."
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  // =========================================
  // QUIZ NOT FOUND
  // =========================================

  if (!quiz) {
    return (
      <div className="p-6">
        <div className="alert alert-error">
          <span>Quiz not found.</span>
        </div>
      </div>
    );
  }

  // =========================================
  // PAGE
  // =========================================

  return (
    <div className="p-6">

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Edit Quiz
        </h1>

        <p className="mt-1 text-base-content/60">
          Update the mathematics quiz.
        </p>
      </div>

      <div className="mt-6">
        <QuizForm
          initialData={quiz}
          editMode
          quizId={id}
          onSubmit={handleUpdateQuiz}
          loading={saving}
        />
      </div>

    </div>
  );
};

export default EditQuiz;