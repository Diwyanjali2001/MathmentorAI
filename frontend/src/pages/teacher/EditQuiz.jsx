import { useParams } from "react-router-dom";
import QuizForm from "../../components/teacher/QuizForm";

const EditQuiz = () => {
  const { id } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Edit Quiz</h1>

      <p className="mt-1 text-base-content/60">
        Editing quiz ID: {id}
      </p>

      <div className="mt-6">
        <QuizForm editMode quizId={id} />
      </div>
    </div>
  );
};

export default EditQuiz;