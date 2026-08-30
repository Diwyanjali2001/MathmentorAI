import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";

const Quiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [selected, setSelected] = useState("");

  const options = ["12", "15", "18", "20"];

  const handleSubmit = () => {
    if (!selected) {
      toast.error("Please select an answer.");
      return;
    }

    navigate(`/student/quiz/${id}/result`);
  };

  return (
    <div className="mx-auto max-w-3xl p-6">

      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Mathematics Quiz
        </h1>

        <span className="badge badge-primary">
          Question 1 / 10
        </span>
      </div>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body">

          <h2 className="text-xl font-semibold">
            What is 6 × 3?
          </h2>

          <div className="mt-5 space-y-3">

            {options.map((option) => (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${
                  selected === option
                    ? "border-primary bg-primary/10"
                    : "border-base-300"
                }`}
              >
                <input
                  type="radio"
                  name="answer"
                  value={option}
                  checked={selected === option}
                  onChange={(e) => setSelected(e.target.value)}
                  className="radio radio-primary"
                />

                <span>{option}</span>
              </label>
            ))}

          </div>

          <button
            onClick={handleSubmit}
            className="btn btn-primary mt-6"
          >
            Submit Answer
          </button>

        </div>
      </div>

    </div>
  );
};

export default Quiz;