import { FiClock } from "react-icons/fi";

const QuizTimer = ({ seconds = 900 }) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formattedTime = `${String(minutes).padStart(
    2,
    "0"
  )}:${String(remainingSeconds).padStart(2, "0")}`;

  const isLowTime = seconds <= 60;

  return (
    <div
      className={`flex items-center gap-2 rounded-xl border px-4 py-2 shadow-sm transition ${
        isLowTime
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-purple-100 bg-purple-50 text-purple-700"
      }`}
    >
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
          isLowTime
            ? "bg-red-100"
            : "bg-purple-100"
        }`}
      >
        <FiClock
          className={`text-lg ${
            isLowTime
              ? "text-red-600"
              : "text-purple-600"
          }`}
        />
      </div>

      <div className="flex flex-col">
        <span className="text-[10px] font-medium uppercase tracking-wide opacity-60">
          Time Left
        </span>

        <span className="font-mono text-sm font-bold">
          {formattedTime}
        </span>
      </div>
    </div>
  );
};

export default QuizTimer;