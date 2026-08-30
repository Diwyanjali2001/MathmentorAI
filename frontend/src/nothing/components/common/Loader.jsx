const Loader = ({
  size = "md",
  text = "Loading...",
}) => {
  const sizeClasses = {
    sm: "loading-sm",
    md: "loading-md",
    lg: "loading-lg",
  };

  return (
    <div className="flex min-h-[150px] flex-col items-center justify-center gap-3">
      <span
        className={`loading loading-spinner ${sizeClasses[size]}`}
      ></span>

      {text && (
        <p className="text-sm text-base-content/60">
          {text}
        </p>
      )}
    </div>
  );
};

export default Loader;