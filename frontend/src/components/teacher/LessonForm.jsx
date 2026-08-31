import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  FiBookOpen,
  FiSave,
  FiArrowLeft,
} from "react-icons/fi";

import lessonService from "../../services/lessonService";

const LessonForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    grade: "",
    subject: "Algebra",
    topic: "",
  });

  const [loading, setLoading] = useState(false);

  // =========================================================
  // HANDLE INPUT
  // =========================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // CREATE LESSON
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Please enter a lesson title.");
      return;
    }

    if (!formData.grade) {
      toast.error("Please select a grade.");
      return;
    }

    if (!formData.topic.trim()) {
      toast.error("Please enter a topic.");
      return;
    }

    setLoading(true);

    try {
      // Send data to backend
      const response = await lessonService.create({
        title: formData.title.trim(),
        description: formData.description.trim(),
        grade: Number(formData.grade),
        subject: formData.subject,
        topic: formData.topic.trim(),
      });

      console.log("Lesson created:", response);

      toast.success("Lesson created successfully!");

      // Go back after successful creation
      navigate("/teacher/lessons");

    } catch (error) {
      console.error("Create lesson error:", error);

      toast.error(
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Failed to create lesson."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* =====================================================
          LESSON TITLE
      ====================================================== */}

      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Lesson Title
        </label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter lesson title"
          className="input input-bordered w-full border-purple-200 bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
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
          placeholder="Enter lesson description"
          rows={4}
          className="textarea textarea-bordered w-full border-purple-200 bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
        />
      </div>

      {/* =====================================================
          GRADE + SUBJECT
      ====================================================== */}

      <div className="grid gap-5 md:grid-cols-2">

        {/* Grade */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Grade
          </label>

          <select
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            className="select select-bordered w-full border-purple-200 bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
          >
            <option value="">
              Select Grade
            </option>

            <option value="6">Grade 6</option>
            <option value="7">Grade 7</option>
            <option value="8">Grade 8</option>
            <option value="9">Grade 9</option>
            <option value="10">Grade 10</option>
            <option value="11">Grade 11</option>
          </select>
        </div>

        {/* Subject */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Subject
          </label>

          <select
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="select select-bordered w-full border-purple-200 bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
          >
            <option value="Algebra">Algebra</option>
            <option value="Geometry">Geometry</option>
            <option value="Fractions">Fractions</option>
            <option value="Statistics">Statistics</option>
          </select>
        </div>

      </div>

      {/* =====================================================
          TOPIC
      ====================================================== */}

      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Topic
        </label>

        <input
          type="text"
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          placeholder="Example: Linear Equations"
          className="input input-bordered w-full border-purple-200 bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
        />
      </div>

      {/* =====================================================
          ACTIONS
      ====================================================== */}

      <div className="flex flex-col-reverse gap-3 border-t border-purple-100 pt-6 sm:flex-row sm:justify-end">

        <button
          type="button"
          onClick={() => navigate(-1)}
          disabled={loading}
          className="btn btn-outline border-purple-200 text-purple-700 hover:border-purple-400 hover:bg-purple-50"
        >
          <FiArrowLeft />
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="btn border-0 bg-purple-700 text-white hover:bg-purple-800"
        >
          {loading ? (
            <>
              <span className="loading loading-spinner loading-sm" />
              Creating...
            </>
          ) : (
            <>
              <FiSave />
              Create Lesson
            </>
          )}
        </button>

      </div>

    </form>
  );
};

export default LessonForm;