import { Link } from "react-router-dom";
import {
  FiShuffle,
  FiArrowRight,
  FiBookOpen,
  FiTarget,
} from "react-icons/fi";

const MixedQuiz = () => {
  return (
    <div className="min-h-full bg-[#faf9ff] p-5 sm:p-6 lg:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 text-xs font-semibold text-purple-700">
          <FiTarget />
          Practice & Assessment
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Mixed Quiz
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
          Test your overall mathematics knowledge with questions
          from different topics.
        </p>
      </div>

      {/* =====================================================
          MAIN CARD
      ====================================================== */}

      <div className="mx-auto max-w-3xl">

        <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm">

          {/* Purple top section */}
          <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-white px-6 py-10 text-center sm:px-10">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-md ring-1 ring-purple-100">
              <FiShuffle className="text-4xl text-purple-600" />
            </div>

            <h2 className="mt-5 text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Ready for a Mixed Quiz?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
              Practice questions from different mathematics
              topics and check how well you understand the
              concepts you have learned.
            </p>

          </div>

          {/* =================================================
              INFO
          ================================================== */}

          <div className="grid gap-4 px-6 py-6 sm:grid-cols-2 sm:px-10">

            {/* Topic */}
            <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-4">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                  <FiBookOpen className="text-lg text-purple-600" />
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-400">
                    Topics
                  </p>

                  <p className="text-sm font-bold text-gray-800">
                    Multiple Mathematics Topics
                  </p>
                </div>

              </div>

            </div>

            {/* Practice */}
            <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-4">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                  <FiTarget className="text-lg text-purple-600" />
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-400">
                    Purpose
                  </p>

                  <p className="text-sm font-bold text-gray-800">
                    Test Your Knowledge
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* =================================================
              ACTION
          ================================================== */}

          <div className="border-t border-gray-100 px-6 py-6 sm:px-10">

            <Link
              to="/student/quiz/mixed/start"
              className="
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-purple-600
                px-5
                py-3.5
                text-sm
                font-bold
                text-white
                shadow-md
                shadow-purple-200
                transition-all
                duration-200
                hover:bg-purple-700
                hover:shadow-lg
                active:scale-[0.98]
              "
            >
              Start Mixed Quiz
              <FiArrowRight className="text-lg" />
            </Link>

            <p className="mt-3 text-center text-xs text-gray-400">
              Answer questions from different mathematics topics
              to measure your overall performance.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default MixedQuiz;