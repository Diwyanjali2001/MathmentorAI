import { FiAlertCircle } from "react-icons/fi";

const Input = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder = "",
  error = "",
  required = false,
  disabled = false,
  className = "",
}) => {
  return (
    <div className="w-full">
      {/* Label */}
      {label && (
        <label
          htmlFor={name}
          className="mb-2 block text-sm font-semibold text-base-content"
        >
          {label}

          {required && (
            <span className="ml-1 text-error">*</span>
          )}
        </label>
      )}

      {/* Input */}
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className={`
          input
          w-full
          rounded-xl
          border
          bg-base-100
          text-sm
          transition-all
          duration-200
          placeholder:text-base-content/40

          ${
            error
              ? `
                border-error
                focus:border-error
                focus:outline-none
                focus:ring-2
                focus:ring-error/20
              `
              : `
                border-base-300
                hover:border-primary/40
                focus:border-primary
                focus:outline-none
                focus:ring-2
                focus:ring-primary/20
              `
          }

          ${
            disabled
              ? "cursor-not-allowed bg-base-200 opacity-60"
              : ""
          }

          ${className}
        `}
      />

      {/* Error */}
      {error && (
        <div className="mt-2 flex items-start gap-1.5 text-xs text-error">
          <FiAlertCircle className="mt-0.5 shrink-0" />

          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default Input;