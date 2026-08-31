import QuizOption from "./QuizOption";

const QuizQuestion = ({
  question,
  selectedAnswer,
  onAnswerSelect,
}) => {
  return (
    <div
      className="
        overflow-hidden
        rounded-2xl
        border border-purple-100
        bg-white
        shadow-sm
      "
    >
      <div className="p-6">

        {/* Question Number */}
        <div className="mb-4 flex items-center gap-2">
          <span
            className="
              rounded-full
              bg-purple-100
              px-3 py-1
              text-xs
              font-bold
              text-purple-700
            "
          >
            Question {question?.number || 1}
          </span>
        </div>

        {/* Question Text */}
        <h2 className="text-xl font-bold leading-8 text-gray-800">
          {question?.text || "Question text"}
        </h2>

        {/* Question Image */}
        {question?.image && (
          <div className="mt-5 flex justify-center rounded-xl bg-gray-50 p-4">
            <img
              src={question.image}
              alt="Question"
              className="
                max-h-64
                max-w-full
                rounded-xl
                object-contain
              "
            />
          </div>
        )}

        {/* Options */}
        <div className="mt-6 space-y-3">
          {question?.options?.map((option) => (
            <QuizOption
              key={option.id || option.value}
              option={option}
              selected={
                selectedAnswer === option.value
              }
              onSelect={onAnswerSelect}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default QuizQuestion;