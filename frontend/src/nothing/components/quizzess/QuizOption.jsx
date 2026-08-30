const QuizOption = ({
  option,
  selected = false,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(option.value)}
      className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
        selected
          ? "border-primary bg-primary/10"
          : "border-base-300 hover:border-primary/50 hover:bg-base-200"
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-semibold ${
          selected
            ? "border-primary bg-primary text-primary-content"
            : "border-base-300"
        }`}
      >
        {option.label || option.value}
      </span>

      <span className="font-medium">
        {option.text}
      </span>
    </button>
  );
};

export default QuizOption;