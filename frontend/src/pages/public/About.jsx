import { FiTarget, FiUsers, FiCpu, FiCheckCircle } from "react-icons/fi";
import Navbar from "../../components/navbar/Navbar";

const About = () => {
  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-white to-purple-100/40">
        {/* Background Decorations */}
        <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-purple-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-5 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-primary" />
              About MathMentor
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#151A3A] sm:text-5xl lg:text-6xl">
              Making Mathematics
              <span className="block text-primary">
                Learning More Personal
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[#4B5578] sm:text-lg">
              MathMentor is an AI-powered adaptive mathematics learning
              system designed to help Grade 6–11 students understand
              mathematics, identify areas for improvement, and learn with
              greater confidence.
            </p>
          </div>
        </div>
      </section>

      {/* ================= ABOUT CARDS ================= */}
      <section className="bg-white px-6 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Why MathMentor?
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#151A3A] sm:text-4xl">
              Learning Designed Around Students
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base text-[#68708A]">
              MathMentor combines personalised learning with intelligent
              support to make mathematics easier to understand.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Our Goal */}
            <div className="group rounded-2xl border border-primary/10 bg-gradient-to-br from-white to-purple-50/70 p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/20 hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                <FiTarget className="text-2xl" />
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#172044]">
                Our Goal
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#68708A]">
                Help students identify their mathematics weaknesses and
                improve their performance through personalised learning
                and targeted practice.
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                <FiCheckCircle />
                Improve with confidence
              </div>
            </div>

            {/* For Students */}
            <div className="group rounded-2xl border border-primary/10 bg-gradient-to-br from-white to-purple-50/70 p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/20 hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                <FiUsers className="text-2xl" />
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#172044]">
                For Students
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#68708A]">
                Created specifically for Grade 6 to Grade 11 students,
                supporting different learning levels and helping students
                build strong mathematical foundations.
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                <FiCheckCircle />
                Grade 6–11 support
              </div>
            </div>

            {/* AI Support */}
            <div className="group rounded-2xl border border-primary/10 bg-gradient-to-br from-white to-purple-50/70 p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/20 hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                <FiCpu className="text-2xl" />
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#172044]">
                AI Support
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#68708A]">
                AI-based assistance provides personalised guidance,
                step-by-step explanations, and support when students face
                difficult mathematics questions.
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                <FiCheckCircle />
                Smart learning assistance
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="px-6 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-purple-600 px-6 py-14 text-center text-white shadow-xl sm:px-10">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Learn Mathematics with Confidence
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            MathMentor helps students understand concepts, practise their
            weak areas, and develop better problem-solving skills.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;