import { FiCheckCircle, FiTarget } from "react-icons/fi";

const TopicProgress = ({ topics = [] }) => {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body">

        <h2 className="card-title">
          Topic Progress
        </h2>

        <div className="mt-3 space-y-4">
          {topics.map((topic) => (
            <div
              key={topic.id || topic.name}
              className="rounded-xl border border-base-300 p-4"
            >
              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FiTarget className="text-primary" />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      {topic.name}
                    </h3>

                    <p className="text-xs text-base-content/60">
                      {topic.completed || 0} lessons completed
                    </p>
                  </div>
                </div>

                <span className="font-bold text-primary">
                  {topic.progress || 0}%
                </span>

              </div>

              <progress
                className="progress progress-primary mt-3 w-full"
                value={topic.progress || 0}
                max="100"
              ></progress>

              {topic.completed && topic.progress >= 100 && (
                <div className="mt-2 flex items-center gap-1 text-xs text-success">
                  <FiCheckCircle />
                  Topic completed
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default TopicProgress;