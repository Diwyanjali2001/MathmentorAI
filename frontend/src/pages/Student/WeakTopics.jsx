import {
  FiTarget,
  FiAlertCircle,
  FiArrowRight,
  FiBookOpen,
} from "react-icons/fi";

const WeakAreas = () => {
  const weakAreas = [
    {
      topic: "Algebra",
      score: 42,
      description: "Practice algebraic expressions and equations.",
    },
    {
      topic: "Fractions",
      score: 48,
      description: "Review fraction operations and simplification.",
    },
    {
      topic: "Geometry",
      score: 51,
      description: "Improve your understanding of angles and shapes.",
    },
    {
      topic: "Ratio & Proportion",
      score: 55,
      description: "Practice ratios, percentages and proportions.",
    },
  ];

  const getStatus = (score) => {
    if (score < 50) return "Weak";
    if (score < 60) return "Medium";
    if (score < 70) return "Good";
    return "Excellent";
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-purple-50 via-white to-violet-50 p-4 sm:p-6 lg:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}
      <div className="mb-8">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100">
            <FiTarget className="text-xl text-purple-700" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-purple-900 sm:text-3xl">
              Weak Areas
            </h1>

            <p className="mt-1 text-sm text-gray-500 sm:text-base">
              Focus on topics that need more practice.
            </p>
          </div>

        </div>

      </div>

      {/* =====================================================
          INFO CARD
      ====================================================== */}
      <div className="mb-6 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">

        <div className="flex items-start gap-4">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100">
            <FiAlertCircle className="text-lg text-purple-700" />
          </div>

          <div>
            <h2 className="font-bold text-purple-900">
              Improve Your Weak Topics
            </h2>

            <p className="mt-1 text-sm leading-6 text-gray-500">
              These topics have lower performance scores. Review the
              recommended lessons and practise more questions to improve.
            </p>
          </div>

        </div>

      </div>

      {/* =====================================================
          WEAK AREA CARDS
      ====================================================== */}
      <div className="grid gap-5 md:grid-cols-2">

        {weakAreas.map((area) => {

          const status = getStatus(area.score);

          return (
            <div
              key={area.topic}
              className="group rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
            >

              {/* Top */}
              <div className="flex items-start justify-between gap-4">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 transition group-hover:bg-purple-200">
                    <FiBookOpen className="text-xl text-purple-700" />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-purple-900">
                      {area.topic}
                    </h2>

                    <span className="text-xs text-gray-400">
                      Mathematics
                    </span>
                  </div>

                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    status === "Weak"
                      ? "bg-red-50 text-red-600"
                      : "bg-orange-50 text-orange-600"
                  }`}
                >
                  {status}
                </span>

              </div>

              {/* Score */}
              <div className="mt-6 flex items-end justify-between">

                <div>
                  <p className="text-xs font-medium text-gray-400">
                    Current Score
                  </p>

                  <p className="mt-1 text-3xl font-bold text-purple-700">
                    {area.score}%
                  </p>
                </div>

                <p className="text-xs text-gray-400">
                  Target: 70%
                </p>

              </div>

              {/* Progress */}
              <div className="mt-4">

                <div className="h-2.5 overflow-hidden rounded-full bg-purple-100">

                  <div
                    className="h-full rounded-full bg-gradient-to-r from-purple-500 to-purple-700 transition-all duration-500"
                    style={{
                      width: `${area.score}%`,
                    }}
                  />

                </div>

              </div>

              {/* Description */}
              <p className="mt-4 text-sm leading-6 text-gray-500">
                {area.description}
              </p>

              {/* Action */}
              <button
                type="button"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-800"
              >
                Practice Topic
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </button>

            </div>
          );
        })}

      </div>

      {/* =====================================================
          EMPTY / MOTIVATION SECTION
      ====================================================== */}
      <div className="mt-8 rounded-2xl border border-purple-100 bg-purple-50 p-6 text-center">

        <FiTarget className="mx-auto text-3xl text-purple-600" />

        <h2 className="mt-3 text-lg font-bold text-purple-900">
          Keep Practising
        </h2>

        <p className="mx-auto mt-1 max-w-xl text-sm leading-6 text-gray-500">
          Regular practice will help you improve your weak areas and
          increase your overall mathematics score.
        </p>

      </div>

    </div>
  );
};

export default WeakAreas;