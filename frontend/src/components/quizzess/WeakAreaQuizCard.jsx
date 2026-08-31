import { FiTarget, FiPlay } from "react-icons/fi";

const WeakAreaQuizCard = ({
  topic = "Weak Topic",
  onStart,
}) => {
  return (
    <div className="card overflow-hidden border border-purple-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">

      <div className="card-body">

        {/* Icon */}
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-violet-600 text-white shadow-md">
          <FiTarget className="text-xl" />
        </div>

        {/* Title */}
        <h2 className="card-title mt-3 text-gray-800">
          Practice Your Weak Area
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500">
          Focus on the topic where you need more practice:
        </p>

        {/* Topic */}
        <div className="mt-1 rounded-xl border border-purple-100 bg-purple-50 px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-purple-500">
            Weak Topic
          </p>

          <p className="mt-1 font-semibold text-purple-700">
            {topic}
          </p>
        </div>

        {/* Button */}
        <div className="card-actions mt-4">
          <button
            onClick={onStart}
            className="btn w-full gap-2 border-0 bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-md hover:from-purple-700 hover:to-violet-700"
          >
            <FiPlay />
            Practice Topic
          </button>
        </div>

      </div>
    </div>
  );
};

export default WeakAreaQuizCard;