import { useState } from "react";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

const LessonForm = ({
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
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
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
          Lesson Information
        </h2>

        <p className="text-sm text-base-content/60">
          Enter the basic details of the mathematics lesson.
        </p>
      </div>

      <Input
        label="Lesson Title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Enter lesson title"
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
          required
        />

        <Select
          label="Topic"
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          placeholder="Select Topic"
          options={[
            { value: "algebra", label: "Algebra" },
            { value: "geometry", label: "Geometry" },
            { value: "fractions", label: "Fractions" },
            { value: "equations", label: "Equations" },
            { value: "statistics", label: "Statistics" },
          ]}
          required
        />
      </div>

      <Input
        label="Duration (minutes)"
        name="duration"
        type="number"
        value={formData.duration}
        onChange={handleChange}
        placeholder="30"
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
          placeholder="Enter lesson description"
          className="textarea textarea-bordered min-h-32 w-full focus:textarea-primary"
        />
      </div>

      <Button
        type="submit"
        loading={loading}
        className="w-full"
      >
        Save Lesson
      </Button>
    </form>
  );
};

export default LessonForm;