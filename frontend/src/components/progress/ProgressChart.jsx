const ProgressChart = ({ data = [] }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm">
      <div className="p-5 sm:p-6">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Progress Overview
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Track your learning progress
            </p>
          </div>

          <div className="rounded-xl bg-purple-50 px-3 py-2">
            <span className="text-xs font-semibold text-purple-700">
              {data.length}{" "}
              {data.length === 1 ? "Topic" : "Topics"}
            </span>
          </div>

        </div>

        {/* =====================================================
            EMPTY STATE
        ====================================================== */}

        {data.length === 0 ? (
          <div className="flex min-h-[180px] flex-col items-center justify-center text-center">

            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-50">
              <svg
                className="h-6 w-6 text-purple-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"
                />
              </svg>
            </div>

            <p className="text-sm font-semibold text-gray-700">
              No progress data yet
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Complete lessons to see your progress.
            </p>

          </div>
        ) : (

          /* ===================================================
              PROGRESS ITEMS
          ==================================================== */

          <div className="mt-6 space-y-5">

            {data.map((item, index) => {

              const value = Math.min(
                100,
                Math.max(
                  0,
                  Number(item?.value) || 0
                )
              );

              return (
                <div key={item?.label || index}>

                  {/* Label + Percentage */}

                  <div className="mb-2 flex items-center justify-between gap-3">

                    <span className="truncate text-sm font-medium text-gray-700">
                      {item?.label || "Topic"}
                    </span>

                    <span className="shrink-0 text-sm font-bold text-purple-700">
                      {Math.round(value)}%
                    </span>

                  </div>

                  {/* Progress Bar */}

                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-purple-50">

                    <div
                      className="
                        h-full
                        rounded-full
                        bg-gradient-to-r
                        from-purple-600
                        to-violet-600
                        transition-all
                        duration-500
                      "
                      style={{
                        width: `${value}%`,
                      }}
                    />

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
};

export default ProgressChart;