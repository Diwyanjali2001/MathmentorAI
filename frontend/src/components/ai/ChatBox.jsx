import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

const ChatBox = ({
  messages = [],
  onSend,
  loading = false,
}) => {
  return (
    <div className="flex h-[600px] flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-lg">

      <div className="border-b border-base-300 bg-primary p-4 text-primary-content">
        <h2 className="font-bold">
          MathMentor AI Tutor
        </h2>

        <p className="text-xs opacity-80">
          Ask questions and get step-by-step explanations.
        </p>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="flex h-full items-center justify-center text-center">
            <div>
              <h3 className="font-semibold">
                Hello! 👋
              </h3>

              <p className="mt-1 text-sm text-base-content/60">
                Ask me about your mathematics problems.
              </p>
            </div>
          </div>
        )}

        {messages.map((message, index) => (
          <ChatMessage
            key={message.id || index}
            message={message}
          />
        ))}

        {loading && <TypingIndicator />}
      </div>

      <ChatInput
        onSend={onSend}
        disabled={loading}
      />

    </div>
  );
};

export default ChatBox;