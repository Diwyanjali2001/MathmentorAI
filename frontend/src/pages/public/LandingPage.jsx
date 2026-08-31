import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiPlayCircle,
  FiCheckCircle,
} from "react-icons/fi";

import Navbar from "../../components/navbar/Navbar";
import heroImage from "../../assets/landing.png";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-base-100">

      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section
        className="relative min-h-[calc(100vh-64px)] overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >

        {/* Very Light Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-white/5" />

        {/* ================= HERO CONTENT ================= */}
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-64px)] max-w-[1500px] items-center px-2 sm:px-4 lg:px-6">

          {/* ================= LEFT SIDE CONTENT (Moved further left with negative margins and max-width adjustment) ================= */}
          <div className="w-full max-w-xl py-12 lg:-ml-10 lg:py-16 xl:-ml-16">

            {/* Small Label */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">

              <span className="h-2 w-2 rounded-full bg-primary" />

              Grade 6–11 • Sinhala & English

            </div>

            {/* Main Heading */}
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#151A3A] sm:text-5xl lg:text-6xl">

              Master Mathematics
              <br />

              <span className="text-purple-600">
                with AI Guidance
              </span>

            </h1>

            {/* Description */}
            <p className="mt-6 max-w-lg text-base leading-7 text-[#4B5578] sm:text-lg">
              Adaptive lessons, instant AI tutoring, and smart weakness
              detection — personalised for every Grade 6–11 student in
              Sri Lanka.
            </p>

            {/* ================= MAIN BUTTONS ================= */}
            <div className="mt-8 flex flex-wrap items-center gap-4">

              {/* Get Started (Centered Content) */}
              <Link
                to="/login"
                className="btn h-14 min-h-14 w-52 rounded-full border-0 bg-purple-500 px-8 text-base font-semibold text-white shadow-lg shadow-purple-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-600 hover:shadow-xl hover:shadow-purple-500/30 inline-flex items-center justify-center gap-3"
              >
                <span>Get Started</span>
                <FiArrowRight className="text-xl" />
              </Link>

              {/* See How It Works */}
              <Link
                to="/features"
                className="btn h-14 min-h-14 w-56 rounded-full border border-primary/30 bg-white px-8 text-base font-semibold text-primary shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-purple-50 hover:shadow-lg inline-flex items-center justify-center gap-3"
              >
                <FiPlayCircle className="text-xl text-primary" />
                <span className="text-primary">See How It Works</span>
              </Link>

            </div>

            {/* ================= SMALL FEATURES ================= */}
            <div className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">

              {/* Personalised Learning */}
              <div className="flex items-center gap-3 rounded-xl border border-primary/10 bg-white/75 p-3 shadow-sm backdrop-blur-sm">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <FiCheckCircle className="text-primary" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#172044]">
                    Personalised
                  </p>

                  <p className="text-xs text-[#68708A]">
                    Learning
                  </p>
                </div>

              </div>

              {/* Step-by-step Explanations */}
              <div className="flex items-center gap-3 rounded-xl border border-primary/10 bg-white/75 p-3 shadow-sm backdrop-blur-sm">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <FiCheckCircle className="text-primary" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#172044]">
                    Step-by-step
                  </p>

                  <p className="text-xs text-[#68708A]">
                    Explanations
                  </p>
                </div>

              </div>

              {/* Track Progress */}
              <div className="flex items-center gap-3 rounded-xl border border-primary/10 bg-white/75 p-3 shadow-sm backdrop-blur-sm">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <FiCheckCircle className="text-primary" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#172044]">
                    Track
                  </p>

                  <p className="text-xs text-[#68708A]">
                    Your Progress
                  </p>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;