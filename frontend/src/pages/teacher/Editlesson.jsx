import { useParams } from "react-router-dom";
import LessonForm from "../../components/teacher/LessonForm";

const EditLesson = () => {
  const { id } = useParams();

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Edit Lesson</h1>
        <p className="text-base-content/60">
          Editing lesson ID: {id}
        </p>
      </div>

      <LessonForm editMode lessonId={id} />
    </div>
  );
};

export default EditLesson;