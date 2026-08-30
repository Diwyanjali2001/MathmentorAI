import { Link } from "react-router-dom";
import { FiBookOpen, FiArrowRight } from "react-icons/fi";

const Lessons = () => {
  const lessons = [
    {
      id: 1,
      title: "Algebra",
      description: "Learn basic algebraic expressions and equations.",
      progress: 75,
    },
    {
      id: 2,
      title: "Geometry",
      description: "Learn shapes, angles and geometric concepts.",
      progress: 45,
    },
    {
      id: 3,
      title: "Fractions",
      description: "Understand operations involving fractions.",
      progress: 30,
    },
    {
      id: 4,
      title: "Statistics",
      description: "Learn basic statistical concepts and data.",
      progress: 60,
    },
  ];

  return (
    <div className="p-6">

      <div className="mb-6">
        <h1 className="text-3xl font-bold">Lessons</h1>
        <p className="mt-1 text-base-content/60">
          Explore mathematics lessons for your grade.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="card border border-base-300 bg-base-100 shadow-sm"
          >
            <div className="card-body">

              <FiBookOpen className="text-3xl text-primary" />

              <h2 className="card-title">
                {lesson.title}
              </h2>

              <p className="text-sm text-base-content/60">
                {lesson.description}
              </p>

              <div className="mt-3">
                <div className="mb-1 flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{lesson.progress}%</span>
                </div>

                <progress
                  className="progress progress-primary w-full"
                  value={lesson.progress}
                  max="100"
                />
              </div>

              <Link
                to={`/student/lessons/${lesson.id}`}
                className="btn btn-primary mt-4"
              >
                View Lesson
                <FiArrowRight />
              </Link>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
};

export default Lessons;