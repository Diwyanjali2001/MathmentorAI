import {
  FiBookOpen,
  FiCheckSquare,
  FiCpu,
  FiBarChart2,
  FiTarget,
  FiStar,
} from "react-icons/fi";

const Features = () => {
  const features = [
    {
      icon: FiBookOpen,
      title: "Interactive Lessons",
      description:
        "Access structured mathematics lessons designed for Grade 6 to Grade 11.",
    },
    {
      icon: FiCheckSquare,
      title: "Mathematics Quizzes",
      description:
        "Test your knowledge through topic-based and mixed quizzes.",
    },
    {
      icon: FiTarget,
      title: "Weak Topic Detection",
      description:
        "Identify topics where you need additional practice based on quiz performance.",
    },
    {
      icon: FiCpu,
      title: "AI Tutor",
      description:
        "Receive step-by-step assistance when you make mistakes or need help.",
    },
    {
      icon: FiBarChart2,
      title: "Progress Tracking",
      description:
        "Monitor your learning progress through performance information.",
    },
    {
      icon: FiStar,
      title: "Personalized Recommendations",
      description:
        "Get recommended lessons and practice activities based on your learning needs.",
    },
  ];

  return (
    <div className="min-h-screen px-6 py-16">

      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <span className="badge badge-primary">
            Features
          </span>

          <h1 className="mt-4 text-4xl font-bold">
            Everything You Need to Learn Better
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base-content/60">
            MathMentor combines learning content, assessment,
            progress tracking and AI assistance in one system.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="card border border-base-300 bg-base-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="card-body">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="text-2xl text-primary" />
                  </div>

                  <h2 className="card-title mt-3">
                    {feature.title}
                  </h2>

                  <p className="text-sm text-base-content/60">
                    {feature.description}
                  </p>

                </div>
              </div>
            );
          })}

        </div>

      </div>

    </div>
  );
};

export default Features;