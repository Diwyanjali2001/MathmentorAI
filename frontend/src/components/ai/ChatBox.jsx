import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

const ChatBox = ({
  messages = [],
  onSend,
  loading = false,
}) => {
  return (
    <div className="flex h-[600px] flex-col overflow-hidden rounded-2xl border border-purple-200 bg-white shadow-lg">

      {/* Header */}
      <div className="border-b border-purple-200 bg-gradient-to-r from-purple-700 via-purple-600 to-violet-600 p-5 text-white">
        <div className="flex items-center gap-3">
          
          {/* AI Icon */}
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 text-xl shadow-sm">
            ✨
          </div>

          <div>
            <h2 className="text-lg font-bold">
              MathMentor AI Tutor
            </h2>

            <p className="text-xs text-purple-100">
              Ask questions and get step-by-step explanations.
            </p>
          </div>

        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-purple-50/60 to-white p-5">

        {/* Empty State */}
        {messages.length === 0 && (
          <div className="flex h-full items-center justify-center text-center">
            <div className="max-w-sm">

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-3xl">
                🤖
              </div>

              <h3 className="text-lg font-bold text-purple-800">
                Hello! Welcome to MathMentor
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Ask me about your mathematics problems and
                I will explain the answer step by step.
              </p>

              {/* Suggestion Buttons */}
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                
                <button
                  type="button"
                  className="rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-medium text-purple-700 transition hover:bg-purple-100"
                >
                  Explain Algebra
                </button>

                <button
                  type="button"
                  className="rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-medium text-purple-700 transition hover:bg-purple-100"
                >
                  Solve an Equation
                </button>

                <button
                  type="button"
                  className="rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-medium text-purple-700 transition hover:bg-purple-100"
                >
                  Help with Maths
                </button>

              </div>

            </div>
          </div>
        )}

        {/* Chat Messages */}
        {messages.map((message, index) => (
          <ChatMessage
            key={message.id || index}
            message={message}
          />
        ))}

        {/* Typing Indicator */}
        {loading && <TypingIndicator />}

      </div>

      {/* Input */}
      <div className="border-t border-purple-200 bg-white p-3">
        <ChatInput
          onSend={onSend}
          disabled={loading}
        />
      </div>

    </div>
  );
};

export default ChatBox;