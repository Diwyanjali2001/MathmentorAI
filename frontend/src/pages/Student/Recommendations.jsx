import { FiStar, FiArrowRight, FiBookOpen } from "react-icons/fi";

const Recommendations = () => {
  const recommendations = [
    {
      id: 1,
      title: "Practice Algebra Basics",
      description:
        "Strengthen your understanding of basic algebra concepts and improve your problem-solving skills.",
      type: "Algebra",
    },
    {
      id: 2,
      title: "Review Fraction Operations",
      description:
        "Review addition, subtraction, multiplication, and division of fractions.",
      type: "Fractions",
    },
    {
      id: 3,
      title: "Complete Geometry Lesson",
      description:
        "Continue learning important geometry concepts and build your mathematical knowledge.",
      type: "Geometry",
    },
  ];

  return (
    <div className="min-h-full bg-gradient-to-br from-white via-purple-50/30 to-white p-6">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-8">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100">
            <FiStar className="text-xl text-purple-600" />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Recommendations
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Learning activities recommended to help you improve.
            </p>
          </div>

        </div>

      </div>

      {/* =====================================================
          RECOMMENDATIONS
      ====================================================== */}

      <div className="space-y-4">

        {recommendations.map((item) => (
          <div
            key={item.id}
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
              hover:-translate-y-0.5
              hover:border-purple-200
              hover:shadow-lg
              hover:shadow-purple-100
            "
          >

            <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center">

              {/* =================================================
                  ICON
              ================================================== */}

              <div
                className="
                  flex
                  h-14
                  w-14
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  bg-purple-50
                  text-purple-600
                  ring-1
                  ring-purple-100
                "
              >
                <FiStar className="text-2xl" />
              </div>

              {/* =================================================
                  CONTENT
              ================================================== */}

              <div className="min-w-0 flex-1">

                <div className="flex flex-wrap items-center gap-2">

                  <h2 className="text-lg font-bold text-gray-800 transition-colors group-hover:text-purple-700">
                    {item.title}
                  </h2>

                  <span className="rounded-full border border-purple-100 bg-purple-50 px-2.5 py-1 text-xs font-medium text-purple-600">
                    {item.type}
                  </span>

                </div>

                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-gray-500">
                  {item.description}
                </p>

                <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                  <FiBookOpen className="text-purple-400" />
                  <span>
                    Recommended based on your learning progress
                  </span>
                </div>

              </div>

              {/* =================================================
                  START BUTTON
              ================================================== */}

              <button
                type="button"
                className="
                  flex
                  shrink-0
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-purple-600
                  px-5
                  py-2.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-sm
                  shadow-purple-200
                  transition-all
                  duration-200
                  hover:bg-purple-700
                  hover:shadow-md
                "
              >
                <span>Start</span>

                <FiArrowRight
                  className="
                    transition-transform
                    duration-200
                    group-hover:translate-x-1
                  "
                />
              </button>

            </div>

          </div>
        ))}

      </div>

      {/* =====================================================
          INFO CARD
      ====================================================== */}

      <div className="mt-8 rounded-2xl border border-purple-100 bg-purple-50/60 p-5">

        <div className="flex items-start gap-3">

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-purple-600 shadow-sm">
            <FiStar />
          </div>

          <div>
            <h3 className="font-semibold text-gray-800">
              Personalized Learning
            </h3>

            <p className="mt-1 text-sm leading-relaxed text-gray-500">
              These recommendations are designed to help you focus on
              areas where you can improve your mathematics skills.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Recommendations;