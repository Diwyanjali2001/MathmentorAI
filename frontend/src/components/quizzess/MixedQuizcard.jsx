import { FiShuffle, FiPlay } from "react-icons/fi";

const MixedQuizCard = ({ onStart }) => {
  return (
    <div className="card border border-primary/20 bg-primary/5 shadow-sm">
      <div className="card-body">

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-content">
          <FiShuffle className="text-xl" />
        </div>

        <h2 className="card-title mt-3">
          Mixed Quiz
        </h2>

        <p className="text-sm text-base-content/60">
          Practice questions from different mathematics
          topics to test your overall knowledge.
        </p>

        <div className="card-actions mt-4">
          <button
            onClick={onStart}
            className="btn btn-primary gap-2"
          >
            <FiPlay />
            Start Mixed Quiz
          </button>
        </div>

      </div>
    </div>
  );
};

export default MixedQuizCard;