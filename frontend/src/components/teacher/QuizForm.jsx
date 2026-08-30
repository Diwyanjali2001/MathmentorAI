import { useState } from "react";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

const QuizForm = ({
  initialData = {},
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm"
    >
      <div>
        <h2 className="text-xl font-bold">
          Quiz Information
        </h2>

        <p className="text-sm text-base-content/60">
          Create a mathematics quiz.
        </p>
      </div>

      <Input
        label="Quiz Title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Enter quiz title"
        required
      />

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
            { value: "easy", label: "Easy" },
            { value: "medium", label: "Medium" },
            { value: "hard", label: "Hard" },
          ]}
        />
      </div>

      <Input
        label="Duration (minutes)"
        name="duration"
        type="number"
        value={formData.duration}
        onChange={handleChange}
        placeholder="15"
      />

      <div>
        <label className="label">
          <span className="label-text font-medium">
            Description
          </span>
        </label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="textarea textarea-bordered w-full"
          placeholder="Enter quiz description"
        />
      </div>

      <Button
        type="submit"
        loading={loading}
        className="w-full"
      >
        Save Quiz
      </Button>
    </form>
  );
};

export default QuizForm;