import ChatBox from "../../components/ai/ChatBox";

const AITutor = () => {
  return (
    <div className="h-full p-6">

      <div className="mb-5">
        <h1 className="text-3xl font-bold">
          AI Mathematics Tutor
        </h1>

        <p className="mt-1 text-base-content/60">
          Ask questions and receive step-by-step mathematical guidance.
        </p>
      </div>

      <ChatBox />

    </div>
  );
};

export default AITutor;