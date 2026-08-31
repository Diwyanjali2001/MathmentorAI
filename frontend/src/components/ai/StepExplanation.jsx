import { FiCheckCircle, FiBookmark } from "react-icons/fi";
import { useState } from "react";

const StepExplanation = ({
  steps = [],
  onSave,
  saving = false,
}) => {
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if (!onSave || saved) return;

    try {
      await onSave(steps);
      setSaved(true);
    } catch (error) {
      console.error("Failed to save explanation:", error);
    }
  };

  return (
    <div className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-violet-50 p-5 shadow-sm">

      {/* Header */}
      <div className="mb-5 flex items-center justify-between gap-3">

        <div>
          <h3 className="text-lg font-bold text-purple-800">
            Step-by-Step Explanation
          </h3>

          <p className="mt-1 text-xs text-purple-600/70">
            Follow each step to understand the solution.
          </p>
        </div>

        {/* Save Button */}
        {onSave && (
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || saved || steps.length === 0}
            className={`
              flex
              items-center
              gap-2
              rounded-xl
              px-3
              py-2
              text-xs
              font-semibold
              transition
              ${
                saved
                  ? "bg-green-100 text-green-700"
                  : "bg-purple-600 text-white shadow-sm shadow-purple-200 hover:bg-purple-700 hover:shadow-md"
              }
              disabled:cursor-not-allowed
              disabled:opacity-60
            `}
          >
            <FiBookmark size={15} />

            {saving
              ? "Saving..."
              : saved
              ? "Saved"
              : "Save"}
          </button>
        )}
      </div>

      {/* Steps */}
      {steps.length > 0 ? (
        <div className="space-y-4">

          {steps.map((step, index) => (
            <div
              key={step.id || index}
              className="flex gap-3 rounded-xl border border-purple-100 bg-white/80 p-4 transition hover:border-purple-200 hover:shadow-sm"
            >
              {/* Step Number */}
              <div
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-gradient-to-br
                  from-purple-600
                  to-violet-600
                  text-sm
                  font-bold
                  text-white
                  shadow-sm
                "
              >
                {index + 1}
              </div>

              {/* Step Content */}
              <div className="flex-1">

                <p className="font-semibold text-gray-800">
                  {step.title || `Step ${index + 1}`}
                </p>

                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  {step.explanation || step.content}
                </p>

              </div>

              {/* Complete Icon */}
              <FiCheckCircle
                className="mt-1 shrink-0 text-purple-500"
                size={19}
              />
            </div>
          ))}

        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-purple-200 bg-white/60 p-6 text-center">
          <p className="text-sm text-gray-500">
            No explanation steps available.
          </p>
        </div>
      )}
    </div>
  );
};

export default StepExplanation;