import {
  FiBookOpen,
  FiCheckSquare,
  FiCpu,
  FiBarChart2,
  FiTarget,
  FiStar,
  FiArrowRight,
} from "react-icons/fi";

import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";

const Features = () => {
  const features = [
    {
      icon: FiBookOpen,
      number: "01",
      title: "Interactive Lessons",
      description:
        "Access structured and easy-to-understand mathematics lessons designed specifically for Grade 6 to Grade 11 students.",
    },
    {
      icon: FiCheckSquare,
      number: "02",
      title: "Mathematics Quizzes",
      description:
        "Test your knowledge with topic-based and mixed quizzes and understand how well you have mastered each topic.",
    },
    {
      icon: FiTarget,
      number: "03",
      title: "Weak Topic Detection",
      description:
        "Identify mathematics topics that require additional practice based on your quiz performance.",
    },
    {
      icon: FiCpu,
      number: "04",
      title: "AI Tutor",
      description:
        "Get intelligent assistance with step-by-step explanations whenever you make mistakes or need additional help.",
    },
    {
      icon: FiBarChart2,
      number: "05",
      title: "Progress Tracking",
      description:
        "Monitor your learning performance and see how your mathematics skills improve over time.",
    },
    {
      icon: FiStar,
      number: "06",
      title: "Personalized Recommendations",
      description:
        "Receive recommended lessons and practice activities based on your individual learning needs and performance.",
    },
  ];

  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-purple-50 to-purple-100/60 px-6 py-16 sm:px-8 lg:py-20">
        {/* Background Glow */}
        <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-purple-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl text-center">
          {/* Label */}
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-5 py-2 text-sm font-semibold text-primary shadow-sm">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Powerful Learning Features
          </span>

          {/* Heading */}
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#151A3A] sm:text-5xl lg:text-6xl">
            Everything You Need to
            <span className="block text-primary">
              Learn Mathematics Better
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-[#59627D] sm:text-lg">
            MathMentor brings lessons, quizzes, AI-powered support and
            personalised learning tools together in one simple platform
            designed for Grade 6–11 students.
          </p>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="bg-white px-6 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              What MathMentor Offers
            </span>

            <h2 className="mt-2 text-3xl font-bold text-[#151A3A] sm:text-4xl">
              Designed Around Your Learning
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-[#68708A]">
              Every feature is designed to help students understand
              mathematics, identify weaknesses and improve with confidence.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group relative overflow-hidden rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl"
                >
                  {/* Number */}
                  <div className="absolute right-5 top-3 text-5xl font-extrabold text-primary/5 transition-colors duration-300 group-hover:text-primary/10">
                    {feature.number}
                  </div>

                  {/* Icon */}
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/20">
                    <Icon className="text-2xl" />
                  </div>

                  {/* Content */}
                  <h3 className="relative mt-6 text-xl font-bold text-[#172044]">
                    {feature.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-6 text-[#68708A]">
                    {feature.description}
                  </p>

                  {/* Bottom Line */}
                  <div className="mt-6 h-1 w-10 rounded-full bg-primary/20 transition-all duration-300 group-hover:w-20 group-hover:bg-primary" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= AI HIGHLIGHT ================= */}
      <section className="bg-gradient-to-br from-purple-50 via-white to-purple-50 px-6 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-purple-500 p-8 shadow-xl sm:p-10 lg:p-14">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              {/* Left */}
              <div className="text-white">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                  <FiCpu className="text-3xl" />
                </div>

                <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
                  Learning That Adapts to You
                </h2>

                <p className="mt-4 max-w-xl leading-7 text-white/80">
                  MathMentor analyses your learning performance and provides
                  personalised support to help you focus on the areas where
                  you need the most improvement.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <div className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">
                    AI Assistance
                  </div>

                  <div className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">
                    Weakness Detection
                  </div>

                  <div className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">
                    Personalised Learning
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <FiTarget className="text-primary" />
                    </div>

                    <div>
                      <p className="font-semibold text-[#172044]">
                        Identify Weak Topics
                      </p>
                      <p className="text-xs text-[#68708A]">
                        Understand where you need more practice
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <FiCpu className="text-primary" />
                    </div>

                    <div>
                      <p className="font-semibold text-[#172044]">
                        Get AI Support
                      </p>
                      <p className="text-xs text-[#68708A]">
                        Receive step-by-step explanations
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <FiBarChart2 className="text-primary" />
                    </div>

                    <div>
                      <p className="font-semibold text-[#172044]">
                        Improve Your Progress
                      </p>
                      <p className="text-xs text-[#68708A]">
                        Track your learning performance
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-white px-6 py-16 sm:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-primary to-purple-500 px-6 py-12 text-center text-white shadow-xl sm:px-10">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to Learn Smarter?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Start your personalised mathematics learning journey with
            MathMentor today.
          </p>

          <Link
            to="/login"
            className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-8 text-sm font-semibold text-primary shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-50 hover:shadow-lg"
          >
            Get Started
            <FiArrowRight className="text-lg" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Features;