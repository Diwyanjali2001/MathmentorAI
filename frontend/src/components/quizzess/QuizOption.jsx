const QuizOption = ({
  option,
  selected = false,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(option.value)}
      className={`
        group
        flex w-full items-center gap-4
        rounded-2xl
        border
        p-4
        text-left
        transition-all duration-200
        ${
          selected
            ? `
              border-purple-500
              bg-gradient-to-r
              from-purple-50
              to-violet-50
              shadow-sm
            `
            : `
              border-base-300
              bg-base-100
              hover:border-purple-300
              hover:bg-purple-50/50
              hover:shadow-sm
            `
        }
      `}
    >
      {/* Option Label */}
      <span
        className={`
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-full
          border
          text-sm
          font-bold
          transition-all
          ${
            selected
              ? `
                border-purple-600
                bg-gradient-to-br
                from-purple-600
                to-violet-600
                text-white
                shadow-sm
              `
              : `
                border-base-300
                bg-base-100
                text-base-content/70
                group-hover:border-purple-400
                group-hover:text-purple-600
              `
          }
        `}
      >
        {option.label || option.value}
      </span>

      {/* Option Text */}
      <span
        className={`
          flex-1 font-medium
          ${
            selected
              ? "text-purple-800"
              : "text-base-content"
          }
        `}
      >
        {option.text}
      </span>

      {/* Selected Indicator */}
      {selected && (
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-purple-600 shadow-sm" />
      )}
    </button>
  );
};

export default QuizOption;