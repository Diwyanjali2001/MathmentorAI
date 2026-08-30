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
    <div className="grid gap-4 rounded-2xl border border-base-300 bg-base-100 p-5 md:grid-cols-2">

      <Select
        label="Grade"
        name="grade"
        value={grade}
        onChange={onGradeChange}
        options={grades}
        placeholder="All Grades"
      />

      <Select
        label="Topic"
        name="topic"
        value={topic}
        onChange={onTopicChange}
        options={topics}
        placeholder="All Topics"
      />

    </div>
  );
};

export default LessonFilter;