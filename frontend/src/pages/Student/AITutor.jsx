import { useEffect, useState } from "react";
import {
  FiBookOpen,
  FiMessageCircle,
  FiStar,
  FiZap,
  FiHelpCircle,
} from "react-icons/fi";
import ChatBox from "../../components/ai/ChatBox";
import aiService from "../../services/aiService";

const AITutor = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // =========================================================
  // LOAD CHAT HISTORY
  // =========================================================

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const history = await aiService.getHistory();

        if (!Array.isArray(history)) {
          return;
        }

        const formattedMessages = [];

        history
          .slice()
          .reverse()
          .forEach((item) => {
            formattedMessages.push({
              id: `${item.id}-user`,
              sender: "user",
              text: item.userMessage,
            });

            formattedMessages.push({
              id: `${item.id}-ai`,
              sender: "ai",
              text: item.aiResponse,
            });
          });

        setMessages(formattedMessages);
      } catch (error) {
        console.error("Failed to load chat history:", error);
      }
    };

    loadHistory();
  }, []);

  // =========================================================
  // SEND QUESTION
  // =========================================================

  const handleSend = async (question) => {
    if (!question.trim() || loading) {
      return;
    }

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await aiService.ask({
        question: question,
        language: "en",
        grade: 10,
        topic: "Algebra",
      });

      const aiMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text:
          response?.answer ||
          response?.response ||
          "Sorry, I could not generate an answer.",
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("AI Tutor Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          sender: "ai",
          text:
            error?.response?.data?.message ||
            "Sorry, something went wrong while contacting the AI Tutor.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-purple-50 via-white to-violet-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* =====================================================
            PAGE HEADER
        ====================================================== */}

        <div className="mb-6 overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm">
          <div className="relative overflow-hidden bg-gradient-to-r from-purple-700 via-purple-600 to-violet-600 px-6 py-7 text-white sm:px-8">
            
            {/* Decorative circles */}
            <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-white/10" />
            <div className="absolute -bottom-20 right-20 h-48 w-48 rounded-full bg-white/5" />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              
              {/* Left */}
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 shadow-lg ring-1 ring-white/20 backdrop-blur-sm">
                  <FiMessageCircle className="text-3xl" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-bold sm:text-3xl">
                      AI Mathematics Tutor
                    </h1>

                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                      AI Tutor
                    </span>
                  </div>

                  <p className="mt-1 max-w-2xl text-sm text-purple-100 sm:text-base">
                    Ask mathematics questions and get clear,
                    step-by-step guidance to improve your understanding.
                  </p>
                </div>
              </div>

              {/* Right */}
              <div className="hidden items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm md:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                  <FiZap className="text-xl" />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Smart Learning
                  </p>

                  <p className="text-xs text-purple-100">
                    Learn at your own pace
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            FEATURE CARDS
        ====================================================== */}

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* Card 1 */}
          <div className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600 transition group-hover:bg-purple-600 group-hover:text-white">
                <FiMessageCircle className="text-xl" />
              </div>

              <div>
                <h3 className="font-semibold text-gray-800">
                  Ask Anything
                </h3>

                <p className="mt-1 text-sm leading-5 text-gray-500">
                  Ask questions about mathematics topics you find difficult.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group rounded-2xl border border-violet-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600 transition group-hover:bg-violet-600 group-hover:text-white">
                <FiBookOpen className="text-xl" />
              </div>

              <div>
                <h3 className="font-semibold text-gray-800">
                  Step-by-Step
                </h3>

                <p className="mt-1 text-sm leading-5 text-gray-500">
                  Understand the method instead of only getting the answer.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600 transition group-hover:bg-purple-600 group-hover:text-white">
                <FiStar className="text-xl" />
              </div>

              <div>
                <h3 className="font-semibold text-gray-800">
                  Personalized Help
                </h3>

                <p className="mt-1 text-sm leading-5 text-gray-500">
                  Get helpful explanations whenever you need support.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            CHAT SECTION
        ====================================================== */}

        <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-lg shadow-purple-100/40">

          {/* Chat Header */}
          <div className="border-b border-purple-100 bg-gradient-to-r from-purple-50 via-white to-violet-50 px-5 py-4 sm:px-6">
            <div className="flex items-center justify-between gap-4">

              <div className="flex items-center gap-3">
                <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-violet-600 text-white shadow-md">
                  <FiStar className="text-lg" />

                  <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                </div>

                <div>
                  <h2 className="font-bold text-gray-800">
                    MathMentor AI
                  </h2>

                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500" />

                    <span className="text-xs text-gray-500">
                      Ready to help
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-purple-100 bg-white px-3 py-2">
                <FiBookOpen className="text-sm text-purple-600" />

                <span className="hidden text-xs font-semibold text-purple-700 sm:block">
                  Mathematics
                </span>
              </div>
            </div>
          </div>

          {/* ChatBox */}
          <div className="bg-gradient-to-b from-white to-purple-50/30 p-3 sm:p-5 lg:p-6">
            <ChatBox
              messages={messages}
              onSend={handleSend}
              loading={loading}
            />
          </div>
        </div>

        {/* =====================================================
            HELP NOTE
        ====================================================== */}

        <div className="mt-5 rounded-2xl border border-purple-100 bg-white px-5 py-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
              <FiHelpCircle />
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-800">
                Need help with a problem?
              </p>

              <p className="mt-0.5 text-xs leading-5 text-gray-500 sm:text-sm">
                Ask the AI Tutor your mathematics question. It will guide you
                through the solution step by step.
              </p>
            </div>
          </div>
        </div>

        {/* =====================================================
            FOOTER
        ====================================================== */}

        <div className="flex items-center justify-center gap-2 py-5 text-center text-xs text-gray-400">
          <FiStar className="text-purple-400" />

          <span>
            MathMentor AI helps you understand mathematics step by step.
          </span>
        </div>
      </div>
    </div>
  );
};

export default AITutor;