import { useState } from "react";
import { toast } from "react-hot-toast";

const QuestionEditor = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleSave = () => {
    if (!question || !answer) {
      toast.error("Please enter the question and answer.");
      return;
    }

    toast.success("Question saved successfully.");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Question Editor</h1>

      <div className="card mt-6 max-w-3xl border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body space-y-4">
          <div>
            <label className="label">
              <span className="label-text font-semibold">Question</span>
            </label>

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="textarea textarea-bordered w-full"
              placeholder="Enter question..."
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text font-semibold">
                Correct Answer
              </span>
            </label>

            <input
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="input input-bordered w-full"
              placeholder="Enter correct answer..."
            />
          </div>

          <button onClick={handleSave} className="btn btn-primary">
            Save Question
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuestionEditor;