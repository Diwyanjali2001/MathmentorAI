const TypingIndicator = () => {
  return (
    <div className="flex items-end gap-3">

      {/* AI Avatar */}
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
          text-white
          shadow-sm
        "
      >
        ✨
      </div>

      {/* Typing Bubble */}
      <div
        className="
          rounded-2xl
          rounded-bl-sm
          border
          border-purple-100
          bg-white
          px-4
          py-3
          shadow-sm
        "
      >
        <div className="flex items-center gap-1.5">

          <span
            className="
              h-2
              w-2
              animate-bounce
              rounded-full
              bg-purple-400
            "
          />

          <span
            className="
              h-2
              w-2
              animate-bounce
              rounded-full
              bg-purple-500
              [animation-delay:150ms]
            "
          />

          <span
            className="
              h-2
              w-2
              animate-bounce
              rounded-full
              bg-violet-600
              [animation-delay:300ms]
            "
          />

        </div>
      </div>

    </div>
  );
};

export default TypingIndicator;