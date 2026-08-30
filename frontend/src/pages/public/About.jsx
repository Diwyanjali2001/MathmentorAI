import { FiTarget, FiUsers, FiCpu } from "react-icons/fi";

const About = () => {
  return (
    <div className="min-h-screen px-6 py-16">

      <div className="mx-auto max-w-5xl">

        <div className="text-center">
          <span className="badge badge-primary">
            About MathMentor
          </span>

          <h1 className="mt-4 text-4xl font-bold">
            Making Mathematics Learning More Personal
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base-content/60">
            MathMentor is an AI-powered adaptive mathematics learning
            system designed to support Grade 6 to Grade 11 students
            in developing their mathematics knowledge and identifying
            areas that require additional practice.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">

          <div className="card border border-base-300 bg-base-100 shadow-sm">
            <div className="card-body items-center text-center">
              <FiTarget className="text-4xl text-primary" />
              <h2 className="card-title mt-3">
                Our Goal
              </h2>
              <p className="text-sm text-base-content/60">
                Help students identify their weaknesses and improve
                their mathematics performance.
              </p>
            </div>
          </div>

          <div className="card border border-base-300 bg-base-100 shadow-sm">
            <div className="card-body items-center text-center">
              <FiUsers className="text-4xl text-primary" />
              <h2 className="card-title mt-3">
                For Students
              </h2>
              <p className="text-sm text-base-content/60">
                Designed specifically for students from Grade 6
                to Grade 11.
              </p>
            </div>
          </div>

          <div className="card border border-base-300 bg-base-100 shadow-sm">
            <div className="card-body items-center text-center">
              <FiCpu className="text-4xl text-primary" />
              <h2 className="card-title mt-3">
                AI Support
              </h2>
              <p className="text-sm text-base-content/60">
                AI-based assistance provides personalized guidance
                and step-by-step explanations.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default About;