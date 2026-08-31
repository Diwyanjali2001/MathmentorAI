import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { FiTarget, FiPlay, FiAlertCircle } from "react-icons/fi";

import weakTopicService from "../../services/weakTopicService";
import quizService from "../../services/quizService";

const WeakAreaQuiz = () => {
  const [weakTopics, setWeakTopics] = useState([]);
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [questionCount, setQuestionCount] = useState(10);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    loadWeakTopics();
  }, []);

  const loadWeakTopics = async () => {
    try {
      setLoading(true);

      const data = await weakTopicService.getMy();

      setWeakTopics(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load weak topics:", error);

      toast.error("Failed to load weak areas.");
    } finally {
      setLoading(false);
    }
  };

  const handleTopicSelect = (topicId) => {
    setSelectedTopics((prev) => {
      if (prev.includes(topicId)) {
        return prev.filter((id) => id !== topicId);
      }

      return [...prev, topicId];
    });
  };

  const handleGenerateQuiz = async () => {
    if (weakTopics.length === 0) {
      toast.error("No weak areas found.");
      return;
    }

    try {
      setGenerating(true);

      const response = await quizService.generateMixedQuiz({
        questionCount,
        weakTopicIds:
          selectedTopics.length > 0
            ? selectedTopics
            : weakTopics.map((topic) => topic.id),
        language: "en",
      });

      console.log("Generated Weak Area Quiz:", response);

      toast.success("Weak area quiz generated successfully.");

      // Temporary:
      // Me response eka balala quiz page ekata navigate karanna puluwan.
      console.log(response);
    } catch (error) {
      console.error("Generate weak area quiz error:", error);

      toast.error(
        error?.message || "Failed to generate weak area quiz."
      );
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6 p-6">

      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
            <FiTarget className="text-2xl text-primary" />
          </div>

          <div>
            <h1 className="text-3xl font-bold">
              Weak Area Quiz
            </h1>

            <p className="text-base-content/60">
              Practice the mathematics topics you need to improve.
            </p>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="alert border border-warning/30 bg-warning/10">
        <FiAlertCircle className="text-xl text-warning" />

        <div>
          <h3 className="font-semibold">
            Personalized Practice
          </h3>

          <p className="text-sm text-base-content/70">
            This quiz focuses on your weak mathematics areas.
          </p>
        </div>
      </div>

      {/* Weak Topics */}
      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body">

          <div className="mb-4">
            <h2 className="card-title">
              Your Weak Areas
            </h2>

            <p className="text-sm text-base-content/60">
              Select the topics you want to practice.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-10">
              <span className="loading loading-spinner loading-lg text-primary" />
            </div>
          ) : weakTopics.length === 0 ? (
            <div className="py-10 text-center">
              <FiTarget className="mx-auto mb-3 text-4xl text-base-content/30" />

              <p className="font-semibold">
                No weak areas found.
              </p>

              <p className="text-sm text-base-content/60">
                Complete some quizzes to identify your weak areas.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {weakTopics.map((topic) => {
                const topicId = topic.id;

                const isSelected =
                  selectedTopics.includes(topicId);

                return (
                  <button
                    key={topicId}
                    type="button"
                    onClick={() => handleTopicSelect(topicId)}
                    className={`
                      rounded-xl
                      border
                      p-4
                      text-left
                      transition
                      ${
                        isSelected
                          ? "border-primary bg-primary/10"
                          : "border-base-300 bg-base-100 hover:border-primary/50"
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">
                          {topic.topicName ||
                            topic.topic?.name ||
                            topic.name ||
                            "Mathematics Topic"}
                        </h3>

                        <p className="mt-1 text-sm text-base-content/60">
                          {topic.subtopicName ||
                            topic.subtopic?.name ||
                            topic.subtopic ||
                            "Weak area"}
                        </p>
                      </div>

                      <input
                        type="checkbox"
                        checked={isSelected}
                        readOnly
                        className="checkbox checkbox-primary"
                      />
                    </div>

                    {topic.score !== undefined && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs">
                          <span>Score</span>
                          <span>{topic.score}%</span>
                        </div>

                        <progress
                          className="progress progress-error mt-1 w-full"
                          value={topic.score}
                          max="100"
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Quiz Settings */}
      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body">

          <h2 className="card-title">
            Quiz Settings
          </h2>

          <div className="max-w-sm">
            <label className="label">
              <span className="label-text font-medium">
                Number of Questions
              </span>
            </label>

            <select
              value={questionCount}
              onChange={(e) =>
                setQuestionCount(Number(e.target.value))
              }
              className="select select-bordered w-full"
            >
              <option value={5}>5 Questions</option>
              <option value={10}>10 Questions</option>
              <option value={15}>15 Questions</option>
              <option value={20}>20 Questions</option>
            </select>
          </div>

          {selectedTopics.length > 0 && (
            <p className="mt-2 text-sm text-primary">
              {selectedTopics.length} weak area
              {selectedTopics.length > 1 ? "s" : ""} selected.
            </p>
          )}

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleGenerateQuiz}
              disabled={generating || loading}
              className="btn btn-primary"
            >
              {generating ? (
                <>
                  <span className="loading loading-spinner loading-sm" />
                  Generating...
                </>
              ) : (
                <>
                  <FiPlay />
                  Start Weak Area Quiz
                </>
              )}
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};

export default WeakAreaQuiz;