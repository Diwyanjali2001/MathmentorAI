import { FiArrowRight, FiTarget } from "react-icons/fi";

const RecommendationCard = ({
  title = "Recommended for You",
  description = "Continue learning based on your recent performance.",
  reason = "Based on your progress",
  onClick,
}) => {
  return (
    <div className="card overflow-hidden border border-purple-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">

      <div className="card-body">

        <div className="flex items-start gap-4">

          {/* Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-violet-600 text-white shadow-md">
            <FiTarget className="text-xl" />
          </div>

          {/* Content */}
          <div className="flex-1">

            <h2 className="card-title text-gray-800">
              {title}
            </h2>

            <p className="mt-1 text-sm leading-6 text-gray-500">
              {description}
            </p>

            {/* Reason */}
            <div className="mt-3 inline-flex rounded-full border border-purple-100 bg-purple-50 px-3 py-1.5">
              <p className="text-xs font-semibold text-purple-700">
                {reason}
              </p>
            </div>

          </div>

        </div>

        {/* Button */}
        {onClick && (
          <div className="card-actions mt-4">

            <button
              onClick={onClick}
              className="btn btn-sm w-full gap-2 border-0 bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-md hover:from-purple-700 hover:to-violet-700 sm:w-auto"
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