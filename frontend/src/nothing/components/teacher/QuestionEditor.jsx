import { useState } from "react";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

const QuestionEditor = ({
  question = {},
  onSave,
  onDelete,
}) => {
  const [text, setText] = useState(question.text || "");
  const [optionA, setOptionA] = useState(question.optionA || "");
  const [optionB, setOptionB] = useState(question.optionB || "");
  const [optionC, setOptionC] = useState(question.optionC || "");
  const [optionD, setOptionD] = useState(question.optionD || "");
  const [correctAnswer, setCorrectAnswer] = useState(
    question.correctAnswer || ""
  );

  const handleSave = () => {
    onSave?.({
      ...question,
      text,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer,
    });
  };

  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">

      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold">
          Question Editor
        </h2>

        {onDelete && (
          <button
            onClick={() => onDelete(question.id)}
            className="btn btn-sm btn-error btn-outline"
          >
            Delete
          </button>
        )}
      </div>

      <div className="space-y-4">

        <div>
          <label className="label">
            <span className="label-text font-medium">
              Question
            </span>
          </label>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter question"
            className="textarea textarea-bordered min-h-28 w-full"
          />
        </div>

        <Input
          label="Option A"
          value={optionA}
          onChange={(e) => setOptionA(e.target.value)}
        />

        <Input
          label="Option B"
          value={optionB}
          onChange={(e) => setOptionB(e.target.value)}
        />

        <Input
          label="Option C"
          value={optionC}
          onChange={(e) => setOptionC(e.target.value)}
        />

        <Input
          label="Option D"
          value={optionD}
          onChange={(e) => setOptionD(e.target.value)}
        />

        <Select
          label="Correct Answer"
          value={correctAnswer}
          onChange={(e) => setCorrectAnswer(e.target.value)}
          placeholder="Select correct answer"
          options={[
            { value: "A", label: "Option A" },
            { value: "B", label: "Option B" },
            { value: "C", label: "Option C" },
            { value: "D", label: "Option D" },
          ]}
        />

        <Button onClick={handleSave}>
          Save Question
        </Button>

      </div>
    </div>
  );
};

export default QuestionEditor;