import {
  FiUserPlus,
  FiBookOpen,
  FiEdit3,
  FiCpu,
  FiBarChart2,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";

import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: <FiUserPlus />,
      title: "Create Your Account",
      description:
        "Register for MathMentor and create your student account to start your personalised mathematics learning journey.",
    },
    {
      number: "02",
      icon: <FiBookOpen />,
      title: "Learn Mathematics",
      description:
        "Access mathematics lessons designed for Grade 6–11 students and learn important concepts at your own pace.",
    },
    {
      number: "03",
      icon: <FiEdit3 />,
      title: "Complete Quizzes",
      description:
        "Test your knowledge by completing quizzes based on the mathematics topics you have studied.",
    },
    {
      number: "04",
      icon: <FiCpu />,
      title: "AI Analyses Your Performance",
      description:
        "MathMentor analyses your quiz performance and identifies topics where you need additional practice.",
    },
    {
      number: "05",
      icon: <FiBarChart2 />,
      title: "Get Personalised Guidance",
      description:
        "Receive personalised recommendations, step-by-step explanations and learning support based on your performance.",
    },
    {
      number: "06",
      icon: <FiCheckCircle />,
      title: "Track Your Progress",
      description:
        "Monitor your learning progress and continuously improve your mathematics knowledge and problem-solving skills.",
    },
  ];

  return (
    <div className="min-h-screen bg-base-100 text-base-content">

      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-purple-50/50 to-purple-100/40 px-6 py-14 sm:px-8 lg:py-16">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-purple-200/30 blur-3xl" />

        <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl text-center">

          <span className="inline-flex items-center rounded-full border border-primary/20 bg-purple-50 px-4 py-2 text-sm font-semibold text-primary shadow-sm">
            HOW IT WORKS
          </span>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#151A3A] sm:text-5xl">
            Start Learning in
            <span className="block text-primary">
              6 Simple Steps
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#68708A] sm:text-lg">
            Follow a simple learning process designed to help you understand
            mathematics, identify weak areas and improve your performance.
          </p>

        </div>
      </section>

      {/* ================= STEPS ================= */}
      <section className="bg-white px-6 py-12 sm:px-8 lg:py-14">

        <div className="mx-auto max-w-6xl">

          {/* Section Heading */}
          <div className="mb-12 text-center">

            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Your Learning Journey
            </span>

            <h2 className="mt-2 text-3xl font-bold text-[#151A3A] sm:text-4xl">
              How MathMentor Works
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#68708A]">
              From creating your account to tracking your progress, MathMentor
              guides you through every stage of your learning journey.
            </p>

          </div>

          {/* ================= STEP GRID ================= */}
          <div className="relative">

            {/* Connecting Line */}
            <div className="pointer-events-none absolute left-[8%] right-[8%] top-[28px] hidden h-[2px] bg-purple-200 lg:block">
              <div className="h-full w-full bg-gradient-to-r from-purple-300 via-primary to-purple-300" />
            </div>

            <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">

              {steps.map((step) => (
                <div
                  key={step.number}
                  className="relative mx-auto w-full max-w-[300px]"
                >

                  {/* ================= NUMBER CIRCLE ================= */}
                  <div
                    className="
                      relative z-20 mx-auto
                      flex h-14 w-14
                      items-center justify-center
                      rounded-full
                      bg-primary
                      text-sm font-bold
                      text-white
                      shadow-lg shadow-primary/30
                      ring-8 ring-white
                    "
                  >
                    {step.number}
                  </div>

                  {/* ================= CARD ================= */}
                  <div
                    className="
                      group
                      mt-[-2px]
                      rounded-2xl
                      border border-purple-100
                      bg-white
                      px-5
                      pb-4
                      pt-7
                      text-center
                      shadow-sm
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-primary/30
                      hover:shadow-lg
                      hover:shadow-purple-100/70
                    "
                  >

                    {/* Icon */}
                    <div
                      className="
                        mx-auto
                        flex h-12 w-12
                        items-center justify-center
                        rounded-full
                        bg-purple-50
                        text-xl
                        text-primary
                        transition-all
                        duration-300
                        group-hover:bg-primary
                        group-hover:text-white
                        group-hover:shadow-md
                        group-hover:shadow-primary/25
                      "
                    >
                      {step.icon}
                    </div>

                    {/* Title */}
                    <h3 className="mt-4 text-base font-bold leading-5 text-[#172044]">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2 text-xs leading-5 text-[#68708A]">
                      {step.description}
                    </p>

                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* ================= AI SECTION ================= */}
      <section className="bg-gradient-to-br from-purple-50 via-white to-purple-50 px-6 py-16 sm:px-8">

        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">

          {/* Left */}
          <div>

            <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-primary">
              <FiCpu />
              AI-Powered Learning
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#151A3A] sm:text-4xl">
              Learning that
              <span className="text-primary"> adapts to you</span>
            </h2>

            <p className="mt-5 leading-7 text-[#68708A]">
              MathMentor uses your quiz performance to understand your
              strengths and weaknesses. Based on your results, the system
              provides targeted learning support and personalised
              recommendations.
            </p>

            <div className="mt-6 space-y-4">

              <div className="flex items-start gap-3">
                <FiCheckCircle className="mt-1 shrink-0 text-xl text-primary" />

                <p className="text-sm text-[#4B5578]">
                  Identify mathematics topics that need more practice.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <FiCheckCircle className="mt-1 shrink-0 text-xl text-primary" />

                <p className="text-sm text-[#4B5578]">
                  Receive step-by-step explanations for difficult questions.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <FiCheckCircle className="mt-1 shrink-0 text-xl text-primary" />

                <p className="text-sm text-[#4B5578]">
                  Follow recommendations based on your learning performance.
                </p>
              </div>

            </div>
          </div>

          {/* Right Card */}
          <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100/50">

            <div className="rounded-2xl bg-gradient-to-br from-primary to-purple-500 p-8 text-white">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <FiCpu className="text-3xl" />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Personalised Learning
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/80">
                Learn according to your own strengths, weaknesses and
                progress with intelligent learning support.
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold">
                <span>Smart Learning</span>
                <FiArrowRight />
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-white px-6 py-16 sm:px-8">

        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-primary to-purple-500 px-6 py-12 text-center text-white shadow-xl shadow-purple-200/50 sm:px-10">

          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to start learning?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Start your personalised mathematics learning journey with
            MathMentor.
          </p>

          <Link
            to="/login"
            className="
              mt-7
              inline-flex
              h-11
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-white
              px-8
              text-sm
              font-semibold
              text-primary
              shadow-md
              transition-all
              duration-200
              hover:-translate-y-0.5
              hover:bg-purple-50
              hover:shadow-lg
            "
          >
            <span>Get Started</span>
            <FiArrowRight className="text-lg" />
          </Link>

        </div>
      </section>

    </div>
  );
};

export default HowItWorks;