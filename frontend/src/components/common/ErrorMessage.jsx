import { FiAlertCircle, FiX } from "react-icons/fi";

const ErrorMessage = ({
  message = "Something went wrong.",
  className = "",
}) => {
  if (!message) return null;

  return (
    <div
      role="alert"
      className={`
        flex
        w-full
        items-start
        gap-3
        rounded-xl
        border
        border-error/20
        bg-error/10
        px-4
        py-3
        text-error
        shadow-sm
        ${className}
      `}
    >
      {/* Error Icon */}
      <div className="mt-0.5 flex shrink-0 items-center justify-center">
        <FiAlertCircle className="text-xl" />
      </div>

      {/* Message */}
      <p className="flex-1 text-sm font-medium leading-6">
        {message}
      </p>
    </div>
  );
};

export default ErrorMessage;