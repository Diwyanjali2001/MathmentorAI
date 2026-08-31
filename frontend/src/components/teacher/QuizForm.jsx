import { useState } from "react";
import { FiSave } from "react-icons/fi";
import toast from "react-hot-toast";

import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

import quizService from "../../services/quizService";

const QuizForm = ({
  initialData = {},
  quizId = null,
  onSubmit,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    title: initialData.title || "",
    description: initialData.description || "",
    grade: initialData.grade || "",
    topic: initialData.topic || "",
    duration: initialData.duration || "",
    difficulty: initialData.difficulty || "",
  });

  const [saving, setSaving] = useState(false);

  // =========================================================
  // HANDLE CHANGE
  // =========================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Please enter a quiz title.");
      return;
    }

    if (!formData.grade) {
      toast.error("Please select a grade.");
      return;
    }

    if (!formData.difficulty) {
      toast.error("Please select difficulty.");
      return;
    }

    setSaving(true);

    try {
      const quizData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        grade: Number(formData.grade),
        topic: formData.topic.trim(),
        duration: formData.duration
          ? Number(formData.duration)
          : null,
        difficulty: formData.difficulty,
      };

      let response;

      // =====================================================
      // UPDATE EXISTING QUIZ
      // =====================================================

      if (quizId) {
        response = await quizService.update(
          quizId,
          quizData
        );

        toast.success("Quiz updated successfully.");
      }

      // =====================================================
      // CREATE NEW QUIZ
      // =====================================================

      else {
        response = await quizService.create(
          quizData
        );

        toast.success("Quiz created successfully.");
      }

      console.log("Quiz response:", response);

      // Send saved data back to parent
      onSubmit?.(response);

    } catch (error) {
      console.error("Quiz save error:", error);

      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Failed to save quiz."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        space-y-6
        rounded-2xl
        border border-purple-100
        bg-white
        p-6
        shadow-sm
      "
    >

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div>
        <h2 className="text-xl font-bold text-purple-800">
          {quizId
            ? "Edit Quiz"
            : "Create Quiz"}
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          {quizId
            ? "Update the mathematics quiz information."
            : "Create a new mathematics quiz."}
        </p>
      </div>

      {/* =====================================================
          TITLE
      ====================================================== */}

      <Input
        label="Quiz Title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Enter quiz title"
        required
      />

      {/* =====================================================
          GRADE + DIFFICULTY
      ====================================================== */}

      <div className="grid gap-4 md:grid-cols-2">

        <Select
          label="Grade"
          name="grade"
          value={formData.grade}
          onChange={handleChange}
          placeholder="Select Grade"
          options={[
            { value: "6", label: "Grade 6" },
            { value: "7", label: "Grade 7" },
            { value: "8", label: "Grade 8" },
            { value: "9", label: "Grade 9" },
            { value: "10", label: "Grade 10" },
            { value: "11", label: "Grade 11" },
          ]}
        />

        <Select
          label="Difficulty"
          name="difficulty"
          value={formData.difficulty}
          onChange={handleChange}
          placeholder="Select Difficulty"
          options={[
            {
              value: "easy",
              label: "Easy",
            },
            {
              value: "medium",
              label: "Medium",
            },
            {
              value: "hard",
              label: "Hard",
            },
          ]}
        />

      </div>

      {/* =====================================================
          TOPIC + DURATION
      ====================================================== */}

      <div className="grid gap-4 md:grid-cols-2">

        <Input
          label="Topic"
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          placeholder="e.g. Algebra"
        />

        <Input
          label="Duration (minutes)"
          name="duration"
          type="number"
          min="1"
          value={formData.duration}
          onChange={handleChange}
          placeholder="15"
        />

      </div>

      {/* =====================================================
          DESCRIPTION
      ====================================================== */}

      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Description
        </label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter quiz description..."
          className="
            textarea
            textarea-bordered
            min-h-28
            w-full
            border-purple-200
            focus:border-purple-500
            focus:outline-none
          "
        />
      </div>

      {/* =====================================================
          SAVE BUTTON
      ====================================================== */}

      <Button
        type="submit"
        loading={saving || loading}
        className="w-full"
      >
        <FiSave />

        {quizId
          ? "Update Quiz"
          : "Save Quiz"}
      </Button>

    </form>
  );
};

export default QuizForm;