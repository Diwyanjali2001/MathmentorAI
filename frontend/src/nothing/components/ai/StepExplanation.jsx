import { FiCheckCircle } from "react-icons/fi";

const StepExplanation = ({
  steps = [],
}) => {
  return (
    <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">

      <h3 className="mb-4 text-lg font-bold text-primary">
        Step-by-Step Explanation
      </h3>

      <div className="space-y-4">
        {steps.map((step, index) => (
          <div
            key={step.id || index}
            className="flex gap-3"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-content">
              {index + 1}
            </div>

            <div className="flex-1">
              <p className="font-medium">
                {step.title || `Step ${index + 1}`}
              </p>

              <p className="mt-1 text-sm text-base-content/70">
                {step.explanation || step.content}
              </p>
            </div>

            <FiCheckCircle className="mt-1 text-success" />
          </div>
        ))}
      </div>

    </div>
  );
};

export default StepExplanation;