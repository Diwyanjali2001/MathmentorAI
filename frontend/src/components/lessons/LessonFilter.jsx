import Select from "../common/Select";

const LessonFilter = ({
  grade,
  topic,
  onGradeChange,
  onTopicChange,
}) => {
  const grades = [
    { value: "6", label: "Grade 6" },
    { value: "7", label: "Grade 7" },
    { value: "8", label: "Grade 8" },
    { value: "9", label: "Grade 9" },
    { value: "10", label: "Grade 10" },
    { value: "11", label: "Grade 11" },
  ];

  const topics = [
    { value: "algebra", label: "Algebra" },
    { value: "geometry", label: "Geometry" },
    { value: "fractions", label: "Fractions" },
    { value: "equations", label: "Equations" },
    { value: "statistics", label: "Statistics" },
  ];

  return (
    <div
      className="
        rounded-2xl
        border border-base-300
        bg-base-100
        p-5
        shadow-sm
        transition-shadow duration-300
        hover:shadow-md
      "
    >
      {/* Filter Header */}
      <div className="mb-5">
        <h3 className="text-lg font-bold text-base-content">
          Filter Lessons
        </h3>

        <p className="mt-1 text-sm text-base-content/60">
          Select a grade and topic to find your lessons.
        </p>
      </div>

      {/* Filters */}
      <div className="grid gap-4 md:grid-cols-2">

        {/* Grade */}
        <div className="rounded-xl bg-purple-50/60 p-3">
          <Select
            label="Grade"
            name="grade"
            value={grade}
            onChange={onGradeChange}
            options={grades}
            placeholder="All Grades"
          />
        </div>

        {/* Topic */}
        <div className="rounded-xl bg-violet-50/60 p-3">
          <Select
            label="Topic"
            name="topic"
            value={topic}
            onChange={onTopicChange}
            options={topics}
            placeholder="All Topics"
          />
        </div>

      </div>
    </div>
  );
};

export default LessonFilter;