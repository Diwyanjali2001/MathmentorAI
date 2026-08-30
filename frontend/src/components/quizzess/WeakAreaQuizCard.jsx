import { FiTarget, FiPlay } from "react-icons/fi";

const WeakAreaQuizCard = ({
  topic = "Weak Topic",
  onStart,
}) => {
  return (
    <div className="card border border-warning/30 bg-warning/5 shadow-sm">
      <div className="card-body">

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning text-warning-content">
          <FiTarget className="text-xl" />
        </div>

        <h2 className="card-title mt-3">
          Practice Your Weak Area
        </h2>

        <p className="text-sm text-base-content/60">
          Your identified weak topic:
        </p>

        <p className="font-semibold text-warning">
          {topic}
        </p>

        <div className="card-actions mt-4">
          <button
            onClick={onStart}
            className="btn btn-warning gap-2"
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