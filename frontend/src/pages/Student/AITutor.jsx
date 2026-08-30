import { useEffect, useState } from "react";
import ChatBox from "../../components/ai/ChatBox";
import aiService from "../../services/aiService";
import userService from "../../services/userService";
import { toast } from "react-hot-toast";

const AITutor = () => {
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      sender: "ai",
      text: "Hi! 👋 I'm your Math Mentor AI Tutor. Ask me any mathematics question and I'll explain it step by step.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    userService.getMe()
      .then((user) => {
        setLanguage(
          String(user?.language || "ENGLISH").toUpperCase() === "SINHALA"
            ? "si"
            : "en"
        );
      })
      .catch(() => {});
  }, []);

  const sendQuestion = async (text) => {
    setMessages((current) => [
      ...current,
      { id: `user-${Date.now()}`, sender: "user", text },
    ]);
    setLoading(true);

    try {
      const response = await aiService.ask({
        question: text,
        language,
      });

      setMessages((current) => [
        ...current,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text:
            response?.answer ||
            "I could not generate an answer. Please try again.",
        },
      ]);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.response?.data ||
        "AI Tutor connection failed.";

      toast.error(String(message));
      setMessages((current) => [
        ...current,
        {
          id: `error-${Date.now()}`,
          sender: "ai",
          text:
            "Sorry, I couldn't connect to the AI Tutor. Make sure the Spring Boot backend and Python AI service are running.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <div className="mb-5">
        <h1 className="text-3xl font-black text-slate-900">
          AI Mathematics Tutor
        </h1>
        <p className="mt-1 text-slate-500">
          Ask a question and get a step-by-step explanation.
        </p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={loading}
          onClick={() => sendQuestion("Can you solve 3x - 9 = 18 step by step?")}
          className="rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50 disabled:opacity-50"
        >
          Solve 3x - 9 = 18
        </button>

        <button
          type="button"
          disabled={loading}
          onClick={() => sendQuestion("Explain algebraic expressions simply.")}
          className="rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50 disabled:opacity-50"
        >
          Explain Algebra
        </button>
      </div>

      <ChatBox
        messages={messages}
        onSend={sendQuestion}
        loading={loading}
      />
    </div>
  );
};

export default AITutor;
