const TypingIndicator = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="rounded-2xl bg-base-200 px-4 py-3">
        <div className="flex gap-1">
          <span className="h-2 w-2 animate-bounce rounded-full bg-base-content/50"></span>
          <span className="h-2 w-2 animate-bounce rounded-full bg-base-content/50 [animation-delay:150ms]"></span>
          <span className="h-2 w-2 animate-bounce rounded-full bg-base-content/50 [animation-delay:300ms]"></span>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;