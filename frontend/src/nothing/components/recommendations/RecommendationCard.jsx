import { FiArrowRight, FiTarget } from "react-icons/fi";

const RecommendationCard = ({
  title = "Recommended for You",
  description = "Continue learning based on your recent performance.",
  reason = "Based on your progress",
  onClick,
}) => {
  return (
    <div className="card border border-primary/20 bg-primary/5 shadow-sm">
      <div className="card-body">

        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-content">
            <FiTarget className="text-xl" />
          </div>

          <div className="flex-1">
            <h2 className="card-title">
              {title}
            </h2>

            <p className="mt-1 text-sm text-base-content/60">
              {description}
            </p>

            <p className="mt-2 text-xs font-medium text-primary">
              {reason}
            </p>
          </div>
        </div>

        {onClick && (
          <div className="card-actions mt-3">
            <button
              onClick={onClick}
              className="btn btn-primary btn-sm gap-2"
            >
              View Recommendation
              <FiArrowRight />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default RecommendationCard;