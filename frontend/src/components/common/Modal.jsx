import { FiX } from "react-icons/fi";

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
}) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/50
        p-4
        backdrop-blur-sm
      "
      onClick={onClose}
    >
      <div
        className={`
          w-full
          ${sizeClasses[size] || sizeClasses.md}
          overflow-hidden
          rounded-2xl
          border
          border-base-300
          bg-base-100
          shadow-2xl
          animate-[fadeIn_0.2s_ease-out]
        `}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-base-300
            bg-primary/5
            px-5
            py-4
          "
        >
          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold text-primary sm:text-xl">
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              btn
              btn-sm
              btn-circle
              btn-ghost
              ml-3
              text-base-content/60
              transition-all
              duration-200
              hover:bg-error/10
              hover:text-error
            "
            aria-label="Close"
          >
            <FiX className="text-lg" />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[75vh] overflow-y-auto p-5 sm:p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;