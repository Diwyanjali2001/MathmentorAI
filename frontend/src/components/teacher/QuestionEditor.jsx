import { useState } from "react";
import { FiSave, FiTrash2 } from "react-icons/fi";

import Input from "../common/Input";
import Button from "../common/Button";
import quizService from "../../services/quizService";

const QuestionEditor = ({
  question = {},
  quizId,
  onSave,
  onDelete,
}) => {
  const [text, setText] = useState(
    question.text ||
      question.questionText ||
      question.question ||
      ""
  );

  const [optionA, setOptionA] = useState(
    question.optionA || ""
  );

  const [optionB, setOptionB] = useState(
    question.optionB || ""
  );

  const [optionC, setOptionC] = useState(
    question.optionC || ""
  );

  const [optionD, setOptionD] = useState(
    question.optionD || ""
  );

  const [correctAnswer, setCorrectAnswer] = useState(
    question.correctAnswer || ""
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // =========================================================
  // SAVE QUESTION
  // =========================================================

  const handleSave = async () => {
    setError("");

    if (!quizId) {
      setError("Quiz ID is required.");
      return;
    }

    if (!text.trim()) {
      setError("Please enter a question.");
      return;
    }

    if (
      !optionA.trim() ||
      !optionB.trim() ||
      !optionC.trim() ||
      !optionD.trim()
    ) {
      setError("Please enter all four options.");
      return;
    }

    if (!correctAnswer) {
      setError("Please select the correct answer.");
      return;
    }

    setLoading(true);

    try {
      const questionData = {
        quizId: quizId,
        questionText: text.trim(),
        optionA: optionA.trim(),
        optionB: optionB.trim(),
        optionC: optionC.trim(),
        optionD: optionD.trim(),
        correctAnswer: correctAnswer,
      };

      let response;

      // Existing question → UPDATE
      if (question.id || question.questionId) {
        const questionId =
          question.id || question.questionId;

        response = await quizService.updateQuestion(
          questionId,
          questionData
        );
      }

      // New question → CREATE
      else {
        response = await quizService.createQuestion(
          questionData
        );
      }

      console.log("Question saved:", response);

      onSave?.(response);

    } catch (err) {
      console.error("Question save error:", err);

      setError(
        err?.response?.data?.message ||
          err?.response?.data?.error ||
          err?.message ||
          "Failed to save question."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // DELETE QUESTION
  // =========================================================

  const handleDelete = async () => {
    const questionId =
      question.id || question.questionId;

    if (!questionId) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this question?"
    );

    if (!confirmed) {
      return;
    }

    setError("");
    setLoading(true);

    try {
      await quizService.deleteQuestion(questionId);

      onDelete?.(questionId);

    } catch (err) {
      console.error("Question delete error:", err);

      setError(
        err?.response?.data?.message ||
          err?.response?.data?.error ||
          err?.message ||
          "Failed to delete question."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">

      {/* HEADER */}
      <div className="mb-6">

        <h2 className="text-xl font-bold text-purple-800">
          {question.id || question.questionId
            ? "Edit Question"
            : "Create Question"}
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Add a multiple-choice mathematics question.
        </p>

      </div>

      {/* ERROR */}
      {error && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="space-y-5">

        {/* QUESTION */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Question
          </label>

          <textarea
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
            placeholder="Enter the question..."
            className="textarea textarea-bordered min-h-28 w-full border-purple-200 focus:border-purple-500 focus:outline-none"
          />
        </div>

        {/* OPTIONS */}
        <div className="grid gap-4 md:grid-cols-2">

          <Input
            label="Option A"
            value={optionA}
            onChange={(e) =>
              setOptionA(e.target.value)
            }
            placeholder="Enter option A"
          />

          <Input
            label="Option B"
            value={optionB}
            onChange={(e) =>
              setOptionB(e.target.value)
            }
            placeholder="Enter option B"
          />

          <Input
            label="Option C"
            value={optionC}
            onChange={(e) =>
              setOptionC(e.target.value)
            }
            placeholder="Enter option C"
          />

          <Input
            label="Option D"
            value={optionD}
            onChange={(e) =>
              setOptionD(e.target.value)
            }
            placeholder="Enter option D"
          />

        </div>

        {/* CORRECT ANSWER */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Correct Answer
          </label>

          <select
            value={correctAnswer}
            onChange={(e) =>
              setCorrectAnswer(e.target.value)
            }
            className="select select-bordered w-full border-purple-200 focus:border-purple-500 focus:outline-none"
          >
            <option value="">
              Select correct answer
            </option>

            <option
              value={optionA}
              disabled={!optionA}
            >
              Option A {optionA && `- ${optionA}`}
            </option>

            <option
              value={optionB}
              disabled={!optionB}
            >
              Option B {optionB && `- ${optionB}`}
            </option>

            <option
              value={optionC}
              disabled={!optionC}
            >
              Option C {optionC && `- ${optionC}`}
            </option>

            <option
              value={optionD}
              disabled={!optionD}
            >
              Option D {optionD && `- ${optionD}`}
            </option>
          </select>
        </div>

        {/* ACTIONS */}
        <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-between">

          {question.id || question.questionId ? (
            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              className="btn btn-outline btn-error gap-2"
            >
              <FiTrash2 />
              Delete Question
            </button>
          ) : (
            <div />
          )}

          <Button
            onClick={handleSave}
            loading={loading}
          >
            <FiSave />
            {question.id || question.questionId
              ? "Update Question"
              : "Save Question"}
          </Button>

        </div>

      </div>
    </div>
  );
};

export default QuestionEditor;