import QuizForm from "../../components/teacher/QuizForm";

const CreateQuiz = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Create Quiz</h1>

      <p className="mt-1 text-base-content/60">
        Create a new mathematics quiz.
      </p>

      <div className="mt-6">
        <QuizForm />
      </div>
    </div>
  );
};

export default CreateQuiz;