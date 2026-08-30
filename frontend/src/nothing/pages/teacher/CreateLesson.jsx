import LessonForm from "../../components/teacher/LessonForm";

const CreateLesson = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Create Lesson</h1>
        <p className="text-base-content/60">
          Create a new mathematics lesson.
        </p>
      </div>

      <LessonForm />
    </div>
  );
};

export default CreateLesson;