import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiBookOpen } from "react-icons/fi";

const LessonDetails = () => {
  const { id } = useParams();

  return (
    <div className="p-6">

      <Link
        to="/student/lessons"
        className="btn btn-ghost mb-5 gap-2"
      >
        <FiArrowLeft />
        Back to Lessons
      </Link>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body">

          <div className="flex items-center gap-3">
            <FiBookOpen className="text-3xl text-primary" />

            <div>
              <h1 className="text-3xl font-bold">
                Lesson Details
              </h1>
              <p className="text-sm text-base-content/60">
                Lesson ID: {id}
              </p>
            </div>
          </div>

          <div className="divider" />

          <h2 className="text-xl font-bold">
            Introduction
          </h2>

          <p className="leading-7 text-base-content/70">
            This lesson contains mathematics concepts,
            explanations and examples to help you understand
            the topic step by step.
          </p>

          <div className="mt-6 flex justify-end">
            <button className="btn btn-primary gap-2">
              Start Lesson
              <FiArrowRight />
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};

export default LessonDetails;