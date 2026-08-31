import { FiLoader } from "react-icons/fi";

const Button = ({
  children,
  type = "button",
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  className = "",
}) => {
  const variantClasses = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    success: "btn-success",
    danger: "btn-error",
    warning: "btn-warning",
    outline: "btn-outline btn-primary",
    ghost: "btn-ghost",
  };

  const sizeClasses = {
    sm: "btn-sm",
    md: "",
    lg: "btn-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        btn
        rounded-xl
        font-semibold
        normal-case
        transition-all
        duration-200
        active:scale-[0.98]

        ${
          variantClasses[variant] ||
          variantClasses.primary
        }

        ${sizeClasses[size] || sizeClasses.md}

        ${
          disabled || loading
            ? "cursor-not-allowed opacity-60"
            : "hover:-translate-y-0.5 hover:shadow-md"
        }

        ${className}
      `}
    >
      {loading ? (
        <>
          <FiLoader className="animate-spin text-base" />
          <span>Loading...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;