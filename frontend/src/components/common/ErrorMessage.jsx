import { FiAlertCircle } from "react-icons/fi";

const ErrorMessage = ({
  message = "Something went wrong.",
  className = "",
}) => {
  if (!message) return null;

  return (
    <div
      role="alert"
      className={`alert alert-error ${className}`}
    >
      <FiAlertCircle className="text-xl" />

      <span>{message}</span>
    </div>
  );
};

export default ErrorMessage;