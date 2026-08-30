import { FiStar, FiArrowRight } from "react-icons/fi";

const Recommendations = () => {
  const recommendations = [
    "Practice Algebra basics",
    "Review Fraction operations",
    "Complete Geometry lesson",
  ];

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold">
        Recommendations
      </h1>

      <p className="mt-1 text-base-content/60">
        Learning activities recommended for you.
      </p>

      <div className="mt-6 space-y-4">

        {recommendations.map((item) => (
          <div
            key={item}
            className="card border border-base-300 bg-base-100 shadow-sm"
          >
            <div className="card-body flex-row items-center">

              <FiStar className="text-3xl text-warning" />

              <div className="flex-1">
                <h2 className="font-bold">{item}</h2>
                <p className="text-sm text-base-content/60">
                  Recommended based on your learning progress.
                </p>
              </div>

              <button className="btn btn-primary btn-sm">
                Start
                <FiArrowRight />
              </button>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
};

export default Recommendations;