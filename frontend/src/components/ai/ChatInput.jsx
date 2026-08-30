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
      className="flex gap-2 border-t border-base-300 p-3"
    >
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask a mathematics question..."
        disabled={disabled}
        className="input input-bordered flex-1"
      />

      <button
        type="submit"
        disabled={disabled || !message.trim()}
        className="btn btn-primary"
      >
        <FiSend />
      </button>
    </form>
  );
};

export default ChatInput;