import { FiUser, FiCpu } from "react-icons/fi";

const ChatMessage = ({ message }) => {
  const isUser = message?.sender === "user";

  return (
    <div
      className={`flex items-end gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* AI Avatar */}
      {!isUser && (
        <div
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-full
            bg-gradient-to-br
            from-purple-600
            to-violet-600
            text-white
            shadow-sm
          "
        >
          <FiCpu size={17} />
        </div>
      )}

      {/* Message Bubble */}
      <div
        className={`
          max-w-[80%]
          px-4
          py-3
          text-sm
          leading-relaxed
          shadow-sm
          transition
          ${
            isUser
              ? `
                rounded-2xl
                rounded-br-sm
                bg-gradient-to-r
                from-purple-600
                to-violet-600
                text-white
              `
              : `
                rounded-2xl
                rounded-bl-sm
                border
                border-purple-100
                bg-white
                text-gray-700
              `
          }
        `}
      >
        <p className="whitespace-pre-wrap">
          {message?.text}
        </p>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-full
            border
            border-purple-200
            bg-purple-100
            text-purple-700
          "
        >
          <FiUser size={17} />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;