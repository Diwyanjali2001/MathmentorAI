import { FiTrendingUp } from "react-icons/fi";

const ProgressCard = ({
  title = "Overall Progress",
  value = 0,
  description = "",
}) => {
  const safeValue = Math.min(
    100,
    Math.max(0, Number(value) || 0)
  );

  return (
    <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm">

      <div className="p-5 sm:p-6">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="flex items-center justify-between gap-4">

          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-500">
              {title}
            </p>

            <div className="mt-1 flex items-baseline gap-1">
              <h2 className="text-3xl font-bold text-gray-800">
                {Math.round(safeValue)}
              </h2>

              <span className="text-lg font-semibold text-purple-600">
                %
              </span>
            </div>
          </div>

          {/* Progress Icon */}

          <div
            className="
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-br
              from-purple-600
              to-violet-600
              text-white
              shadow-sm
            "
          >
            <FiTrendingUp className="text-xl" />
          </div>

        </div>

        {/* =====================================================
            DESCRIPTION
        ====================================================== */}

        {description && (
          <p className="mt-3 text-sm leading-6 text-gray-500">
            {description}
          </p>
        )}

        {/* =====================================================
            PROGRESS BAR
        ====================================================== */}

        <div className="mt-5">

          <div className="h-3 w-full overflow-hidden rounded-full bg-purple-50">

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
                width: `${safeValue}%`,
              }}
            />

          </div>

        </div>

        {/* =====================================================
            BOTTOM STATUS
        ====================================================== */}

        <div className="mt-3 flex items-center justify-between">

          <span className="text-xs text-gray-400">
            0%
          </span>

          <span className="text-xs font-medium text-purple-600">
            {Math.round(safeValue)}% completed
          </span>

          <span className="text-xs text-gray-400">
            100%
          </span>

        </div>

      </div>

    </div>
  );
};

export default ProgressCard;