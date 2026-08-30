import { FiAlertCircle, FiCheck } from "react-icons/fi";

const WrongAnswerExplanation = ({
  question,
  userAnswer,
  correctAnswer,
  explanation,
}) => {
  return (
    <div className="rounded-2xl border border-error/20 bg-error/5 p-5">

      <div className="flex items-start gap-3">
        <FiAlertCircle className="mt-1 shrink-0 text-xl text-error" />

        <div>
          <h3 className="font-bold text-error">
            Let's understand the mistake
          </h3>

          {question && (
            <p className="mt-2 text-sm">
              <span className="font-semibold">
                Question:
              </span>{" "}
              {question}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-3">

        <div className="rounded-xl bg-base-100 p-3">
          <p className="text-xs text-base-content/60">
            Your Answer
          </p>

          <p className="font-semibold text-error">
            {userAnswer}
          </p>
        </div>

        <div className="rounded-xl bg-base-100 p-3">
          <p className="text-xs text-base-content/60">
            Correct Answer
          </p>

          <p className="flex items-center gap-2 font-semibold text-success">
            <FiCheck />
            {correctAnswer}
          </p>
        </div>

        {explanation && (
          <div className="rounded-xl bg-base-100 p-3">
            <p className="text-xs text-base-content/60">
              Explanation
            </p>

            <p className="mt-1 text-sm">
              {explanation}
            </p>
          </div>
        )}

      </div>

    </div>
  );
};

export default WrongAnswerExplanation;