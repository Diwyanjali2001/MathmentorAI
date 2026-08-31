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
    <div className="flex min-h-[150px] flex-col items-center justify-center gap-4">
      {/* Spinner */}
      <div className="flex items-center justify-center">
        <span
          className={`
            loading
            loading-spinner
            ${sizeClasses[size] || sizeClasses.md}
            text-primary
          `}
        ></span>
      </div>

      {/* Loading Text */}
      {text && (
        <div className="text-center">
          <p className="text-sm font-medium text-base-content/70">
            {text}
          </p>

          <p className="mt-1 text-xs text-base-content/40">
            Please wait...
          </p>
        </div>
      )}
    </div>
  );
};

export default Loader;