import { Link } from "react-router-dom";
import { FiArrowRight, FiBookOpen, FiCpu, FiTrendingUp } from "react-icons/fi";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-base-100">

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 via-base-100 to-secondary/10">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <span className="badge badge-primary mb-5">
                AI-Powered Mathematics Learning
              </span>

              <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                Learn Mathematics
                <span className="text-primary"> Smarter</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg text-base-content/60">
                MathMentor helps Grade 6–11 students improve their
                mathematics skills through personalized lessons,
                quizzes, progress tracking and an AI tutor.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/register"
                  className="btn btn-primary gap-2"
                >
                  Get Started
                  <FiArrowRight />
                </Link>

                <Link
                  to="/features"
                  className="btn btn-outline"
                >
                  Explore Features
                </Link>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="grid max-w-md grid-cols-2 gap-4">

                <div className="rounded-3xl bg-primary p-8 text-primary-content shadow-xl">
                  <FiBookOpen className="text-4xl" />
                  <h3 className="mt-5 text-xl font-bold">
                    Interactive Lessons
                  </h3>
                  <p className="mt-2 text-sm opacity-80">
                    Learn concepts step by step.
                  </p>
                </div>

                <div className="mt-8 rounded-3xl bg-secondary p-8 text-secondary-content shadow-xl">
                  <FiCpu className="text-4xl" />
                  <h3 className="mt-5 text-xl font-bold">
                    AI Tutor
                  </h3>
                  <p className="mt-2 text-sm opacity-80">
                    Get help with difficult questions.
                  </p>
                </div>

                <div className="-mt-8 rounded-3xl bg-accent p-8 text-accent-content shadow-xl">
                  <FiTrendingUp className="text-4xl" />
                  <h3 className="mt-5 text-xl font-bold">
                    Track Progress
                  </h3>
                  <p className="mt-2 text-sm opacity-80">
                    Understand your learning progress.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl rounded-3xl bg-primary px-6 py-12 text-center text-primary-content">
          <h2 className="text-3xl font-bold">
            Ready to improve your Mathematics?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl opacity-80">
            Start learning with MathMentor and build your
            mathematics confidence.
          </p>

          <Link
            to="/register"
            className="btn mt-6 bg-base-100 text-primary hover:bg-base-200"
          >
            Create Account
          </Link>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;