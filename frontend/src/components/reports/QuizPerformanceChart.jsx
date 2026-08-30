const QuizPerformanceChart = ({ quizzes = [] }) => {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body">

        <h2 className="card-title">
          Quiz Performance
        </h2>

        <div className="mt-5 space-y-4">
          {quizzes.map((quiz) => (
            <div key={quiz.id || quiz.title}>

              <div className="mb-2 flex justify-between">
                <span className="text-sm font-medium">
                  {quiz.title}
                </span>

                <span className="text-sm font-bold text-primary">
                  {quiz.score}%
                </span>
              </div>

              <progress
                className="progress progress-primary w-full"
                value={quiz.score || 0}
                max="100"
              ></progress>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default QuizPerformanceChart;