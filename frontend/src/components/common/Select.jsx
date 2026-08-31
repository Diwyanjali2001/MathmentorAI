import { FiChevronDown, FiAlertCircle } from "react-icons/fi";

const Select = ({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  error = "",
  required = false,
  disabled = false,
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

      {/* Select Wrapper */}
      <div className="relative">
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={`
            select
            w-full
            appearance-none
            rounded-xl
            border
            bg-base-100
            pr-10
            text-sm
            transition-all
            duration-200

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
                : "cursor-pointer"
            }
          `}
        >
          {/* Placeholder */}
          <option value="" disabled>
            {placeholder}
          </option>

          {/* Options */}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>

        {/* Dropdown Icon */}
        <div
          className="
            pointer-events-none
            absolute
            right-3
            top-1/2
            -translate-y-1/2
            text-base-content/50
          "
        >
          <FiChevronDown className="text-lg" />
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-2 flex items-start gap-1.5 text-xs text-error">
          <FiAlertCircle className="mt-0.5 shrink-0" />

          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default Select;