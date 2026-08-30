import { FiTrendingUp } from "react-icons/fi";

const ProgressCard = ({
  title = "Overall Progress",
  value = 0,
  description = "",
}) => {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body">

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-base-content/60">
              {title}
            </p>

            <h2 className="mt-1 text-3xl font-bold">
              {value}%
            </h2>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
            <FiTrendingUp className="text-2xl text-success" />
          </div>
        </div>

        {description && (
          <p className="mt-2 text-sm text-base-content/60">
            {description}
          </p>
        )}

        <progress
          className="progress progress-success mt-3 w-full"
          value={value}
          max="100"
        ></progress>

      </div>
    </div>
  );
};

export default ProgressCard;