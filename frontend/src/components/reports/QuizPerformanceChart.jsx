const QuizPerformanceChart = ({ quizzes = [] }) => {
  return (
    <div className="card overflow-hidden border border-purple-100 bg-white shadow-sm transition duration-200 hover:shadow-md">
      <div className="card-body">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="card-title text-gray-800">
              Quiz Performance
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Your recent quiz results
            </p>
          </div>

          <div className="rounded-xl bg-purple-50 px-3 py-2">
            <span className="text-xs font-semibold text-purple-700">
              Performance
            </span>
          </div>
        </div>

        {/* Quiz List */}
        <div className="mt-6 space-y-5">

          {quizzes.length > 0 ? (
            quizzes.map((quiz) => {
              const score = quiz.score || 0;

              return (
                <div key={quiz.id || quiz.title}>

                  {/* Quiz Title + Score */}
                  <div className="mb-2 flex items-center justify-between gap-3">

                    <span className="min-w-0 truncate text-sm font-medium text-gray-700">
                      {quiz.title}
                    </span>

                    <span className="shrink-0 rounded-full bg-purple-50 px-3 py-1 text-sm font-bold text-purple-700">
                      {score}%
                    </span>

                  </div>

                  {/* Progress */}
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">

                    <div
                      className="h-full rounded-full bg-gradient-to-r from-purple-600 to-violet-600 transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          Math.max(score, 0),
                          100
                        )}%`,
                      }}
                    />

                  </div>

                </div>
              );
            })
          ) : (
            /* Empty State */
            <div className="rounded-2xl border border-dashed border-purple-200 bg-purple-50/50 p-8 text-center">

              <p className="font-medium text-gray-700">
                No quiz results yet
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Complete a quiz to see your performance here.
              </p>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default QuizPerformanceChart;