import { FiAlertTriangle } from "react-icons/fi";

const WeakTopics = () => {
  const topics = [
    { name: "Algebra", score: 42 },
    { name: "Fractions", score: 38 },
    { name: "Geometry", score: 47 },
  ];

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold">
        Weak Topics
      </h1>

      <p className="mt-1 text-base-content/60">
        Topics that need additional practice.
      </p>

      <div className="mt-6 space-y-4">

        {topics.map((topic) => (
          <div
            key={topic.name}
            className="card border border-error/30 bg-base-100 shadow-sm"
          >
            <div className="card-body">

              <div className="flex items-center gap-3">
                <FiAlertTriangle className="text-2xl text-error" />

                <div className="flex-1">
                  <div className="flex justify-between">
                    <h2 className="font-bold">{topic.name}</h2>
                    <span>{topic.score}%</span>
                  </div>

                  <progress
                    className="progress progress-error mt-2 w-full"
                    value={topic.score}
                    max="100"
                  />
                </div>

              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
};

export default WeakTopics;