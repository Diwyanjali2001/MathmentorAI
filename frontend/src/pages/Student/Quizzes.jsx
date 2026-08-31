import { Link } from "react-router-dom";
import {
  FiClipboard,
  FiArrowRight,
  FiClock,
  FiHelpCircle,
} from "react-icons/fi";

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

  const getDifficultyStyle = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-50 text-green-600 border-green-200";

      case "Medium":
        return "bg-amber-50 text-amber-600 border-amber-200";

      case "Hard":
        return "bg-red-50 text-red-600 border-red-200";

      default:
        return "bg-purple-50 text-purple-600 border-purple-200";
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-white via-purple-50/30 to-white p-6">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-8">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100">
            <FiClipboard className="text-xl text-purple-600" />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Quizzes
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Test your mathematics knowledge and improve your skills.
            </p>
          </div>

        </div>

      </div>

      {/* =====================================================
          QUIZ CARDS
      ====================================================== */}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="
              group
              overflow-hidden
              rounded-2xl
              border
              border-purple-100
              bg-white
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-purple-200
              hover:shadow-lg
              hover:shadow-purple-100
            "
          >

            {/* Top Purple Area */}

            <div className="relative bg-gradient-to-br from-purple-50 to-violet-50 px-6 py-5">

              <div className="flex items-start justify-between">

                {/* Icon */}

                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                    bg-white
                    text-purple-600
                    shadow-sm
                    ring-1
                    ring-purple-100
                  "
                >
                  <FiClipboard className="text-2xl" />
                </div>

                {/* Difficulty */}

                <span
                  className={`
                    rounded-full
                    border
                    px-3
                    py-1
                    text-xs
                    font-semibold
                    ${getDifficultyStyle(quiz.difficulty)}
                  `}
                >
                  {quiz.difficulty}
                </span>

              </div>

            </div>

            {/* Card Content */}

            <div className="p-6">

              <h2 className="text-xl font-bold text-gray-800 transition-colors group-hover:text-purple-700">
                {quiz.title}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Practice important mathematics concepts and check your
                understanding.
              </p>

              {/* Quiz Information */}

              <div className="mt-5 flex items-center gap-5">

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FiHelpCircle className="text-purple-500" />
                  <span>
                    {quiz.questions} questions
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FiClock className="text-purple-500" />
                  <span>
                    Practice
                  </span>
                </div>

              </div>

              {/* Start Button */}

              <Link
                to={`/student/quiz/${quiz.id}`}
                className="
                  mt-6
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-purple-600
                  px-5
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-sm
                  shadow-purple-200
                  transition-all
                  duration-200
                  hover:bg-purple-700
                  hover:shadow-md
                  hover:shadow-purple-200
                "
              >
                <span>Start Quiz</span>

                <FiArrowRight
                  className="
                    transition-transform
                    duration-200
                    group-hover:translate-x-1
                  "
                />
              </Link>

            </div>

          </div>
        ))}

      </div>

      {/* =====================================================
          BOTTOM INFO
      ====================================================== */}

      <div className="mt-8 rounded-2xl border border-purple-100 bg-purple-50/60 p-5">

        <div className="flex items-start gap-3">

          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-purple-600 shadow-sm">
            <FiHelpCircle />
          </div>

          <div>
            <h3 className="font-semibold text-gray-800">
              Keep practising
            </h3>

            <p className="mt-1 text-sm leading-relaxed text-gray-500">
              Complete quizzes regularly to identify your weak areas
              and improve your mathematics performance.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Quizzes;