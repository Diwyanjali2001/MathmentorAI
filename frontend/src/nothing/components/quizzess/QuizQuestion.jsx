import QuizOption from "./QuizOption";

const QuizQuestion = ({
  question,
  selectedAnswer,
  onAnswerSelect,
}) => {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body">

        <p className="mb-2 text-sm font-medium text-primary">
          Question {question?.number || 1}
        </p>

        <h2 className="text-xl font-semibold">
          {question?.text || "Question text"}
        </h2>

        {question?.image && (
          <img
            src={question.image}
            alt="Question"
            className="mt-4 max-h-64 rounded-xl object-contain"
          />
        )}

        <div className="mt-5 grid gap-3">
          {question?.options?.map((option) => (
            <QuizOption
              key={option.id || option.value}
              option={option}
              selected={selectedAnswer === option.value}
              onSelect={onAnswerSelect}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default QuizQuestion;