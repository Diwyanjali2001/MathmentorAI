import { useState } from "react";
import { FiSend } from "react-icons/fi";

const ChatInput = ({
  onSend,
  disabled = false,
}) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    onSend?.(trimmedMessage);

    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-3 bg-white p-3"
    >
      {/* Input */}
      <div className="relative flex-1">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask a mathematics question..."
          disabled={disabled}
          className="
            w-full
            rounded-xl
            border
            border-purple-200
            bg-purple-50/40
            px-4
            py-3
            text-sm
            text-gray-800
            outline-none
            transition
            placeholder:text-gray-400
            focus:border-purple-500
            focus:bg-white
            focus:ring-2
            focus:ring-purple-200
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        />
      </div>

      {/* Send Button */}
      <button
        type="submit"
        disabled={disabled || !message.trim()}
        className="
          flex
          h-11
          w-11
          shrink-0
          items-center
          justify-center
          rounded-xl
          bg-gradient-to-r
          from-purple-600
          to-violet-600
          text-white
          shadow-md
          shadow-purple-200
          transition
          duration-200
          hover:scale-105
          hover:from-purple-700
          hover:to-violet-700
          hover:shadow-lg
          active:scale-95
          disabled:cursor-not-allowed
          disabled:scale-100
          disabled:opacity-40
          disabled:shadow-none
        "
        aria-label="Send message"
      >
        <FiSend size={18} />
      </button>
    </form>
  );
};

export default ChatInput;