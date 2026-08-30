import { FiClock } from "react-icons/fi";

const QuizTimer = ({ seconds = 900 }) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formattedTime = `${String(minutes).padStart(
    2,
    "0"
  )}:${String(remainingSeconds).padStart(2, "0")}`;

  return (
    <div className="flex items-center gap-2 rounded-xl bg-base-200 px-4 py-2">
      <FiClock className="text-primary" />

      <span className="font-mono font-bold">
        {formattedTime}
      </span>
    </div>
  );
};

export default QuizTimer;