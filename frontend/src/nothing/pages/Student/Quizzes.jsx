import { Link } from "react-router-dom";
import { FiClipboard, FiArrowRight } from "react-icons/fi";

const Quizzes = () => {
  const quizzes = [
    {
      id: 1,
      title: "Algebra Quiz",
      questions: 10,
      difficulty: "Medium",
    },
    {
      id: 2,
      title: "Geometry Quiz",
      questions: 15,
      difficulty: "Easy",
    },
    {
      id: 3,
      title: "Fractions Quiz",
      questions: 10,
      difficulty: "Hard",
    },
  ];

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold">Quizzes</h1>

      <p className="mt-1 text-base-content/60">
        Test your mathematics knowledge.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="card border border-base-300 bg-base-100 shadow-sm"
          >
            <div className="card-body">

              <FiClipboard className="text-3xl text-primary" />

              <h2 className="card-title">
                {quiz.title}
              </h2>

              <p className="text-sm text-base-content/60">
                {quiz.questions} questions
              </p>

              <div className="badge badge-outline">
                {quiz.difficulty}
              </div>

              <Link
                to={`/student/quiz/${quiz.id}`}
                className="btn btn-primary mt-4"
              >
                Start Quiz
                <FiArrowRight />
              </Link>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
};

export default Quizzes;