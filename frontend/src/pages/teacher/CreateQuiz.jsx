import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import QuizForm from "../../components/teacher/QuizForm";
import quizService from "../../services/quizService";

const CreateQuiz = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleCreateQuiz = async (formData) => {
    try {
      setLoading(true);

      // Backend ekata yawanawa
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

      await quizService.create(data);

      toast.success("Quiz created successfully!");

      // Create una passe quiz list ekata
      navigate("/teacher/quizzes");
    } catch (error) {
      console.error("Create Quiz Error:", error);

      toast.error(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to create quiz."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Create Quiz
        </h1>

        <p className="mt-1 text-base-content/60">
          Create a new mathematics quiz.
        </p>
      </div>

      <div className="mt-6">
        <QuizForm
          onSubmit={handleCreateQuiz}
          loading={loading}
        />
      </div>

    </div>
  );
};

export default CreateQuiz;