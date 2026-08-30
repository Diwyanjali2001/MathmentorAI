import { FiUser, FiCpu } from "react-icons/fi";

const ChatMessage = ({ message }) => {
  const isUser = message?.sender === "user";

  return (
    <div
      className={`flex gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-content">
          <FiCpu />
        </div>
      )}

      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          isUser
            ? "rounded-br-sm bg-primary text-primary-content"
            : "rounded-bl-sm bg-base-200"
        }`}
      >
        <p className="whitespace-pre-wrap text-sm">
          {message?.text}
        </p>
      </div>

      {isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-base-300">
          <FiUser />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;