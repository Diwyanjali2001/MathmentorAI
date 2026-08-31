import { FiCheckCircle, FiTarget } from "react-icons/fi";

const TopicProgress = ({ topics = [] }) => {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="card-title">
              Topic Progress
            </h2>

            <p className="mt-1 text-sm text-base-content/60">
              Track your progress by mathematics topic
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100">
            <FiTarget className="text-xl text-purple-600" />
          </div>
        </div>

        {/* Topics */}
        <div className="mt-5 space-y-4">
          {topics.length === 0 ? (
            <div className="rounded-xl border border-dashed border-base-300 p-6 text-center">
              <FiTarget className="mx-auto text-3xl text-base-content/30" />

              <p className="mt-2 font-medium">
                No topic progress available
              </p>

              <p className="mt-1 text-sm text-base-content/50">
                Complete lessons to see your topic progress.
              </p>
            </div>
          ) : (
            topics.map((topic) => {
              const progress = topic.progress || 0;
              const completed = topic.completed || 0;

              return (
                <div
                  key={topic.id || topic.name}
                  className="
                    rounded-2xl
                    border border-base-300
                    bg-base-100
                    p-4
                    transition
                    hover:border-purple-200
                    hover:shadow-sm
                  "
                >
                  {/* Topic Header */}
                  <div className="flex items-center justify-between gap-4">

                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100">
                        <FiTarget className="text-purple-600" />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-semibold">
                          {topic.name}
                        </h3>

                        <p className="text-xs text-base-content/60">
                          {completed} lessons completed
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 text-lg font-bold text-purple-600">
                      {progress}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-purple-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-600 to-violet-600 transition-all duration-500"
                        style={{
                          width: `${Math.min(
                            Math.max(progress, 0),
                            100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Completed */}
                  {completed > 0 && progress >= 100 && (
                    <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-success">
                      <FiCheckCircle />
                      Topic completed
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
};

export default TopicProgress;