import { useState } from "react";
import {
  FiMail,
  FiMapPin,
  FiSend,
  FiMessageCircle,
} from "react-icons/fi";
import { toast } from "react-hot-toast";

import Navbar from "../../components/navbar/Navbar";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("Message submitted successfully!");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#171044]">
      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= CONTACT PAGE ================= */}
      <main className="relative min-h-[calc(100vh-64px)] overflow-hidden bg-gradient-to-br from-white via-purple-50/50 to-purple-100/60">

        {/* ================= BACKGROUND DECORATIONS ================= */}

        <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-purple-200/40 blur-3xl" />

        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-purple-300/30 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-purple-200/30 blur-3xl" />

        {/* Small dots */}
        <div className="pointer-events-none absolute left-6 top-28 hidden opacity-40 lg:block">
          <div className="grid grid-cols-5 gap-2">
            {Array.from({ length: 25 }).map((_, index) => (
              <span
                key={index}
                className="h-1.5 w-1.5 rounded-full bg-purple-400"
              />
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute right-8 top-52 hidden opacity-30 lg:block">
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 20 }).map((_, index) => (
              <span
                key={index}
                className="h-1.5 w-1.5 rounded-full bg-purple-500"
              />
            ))}
          </div>
        </div>

        {/* ================= MAIN CONTENT ================= */}

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-14 sm:px-8 lg:px-10 lg:py-16">

          {/* ================= HEADER ================= */}

          <div className="mx-auto max-w-3xl text-center">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-purple-50 px-5 py-2 text-sm font-semibold text-purple-700 shadow-sm">
              <FiMessageCircle className="text-base" />
              Contact MathMentor
            </div>

            {/* Heading */}
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#171044] sm:text-5xl lg:text-6xl">
              Get in{" "}
              <span className="text-purple-600">
                Touch
              </span>
            </h1>

            {/* Small underline */}
            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-purple-700 to-purple-400" />

            {/* Description */}
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#6B6585] sm:text-lg">
              Have a question, suggestion, or need help with MathMentor?
              We would love to hear from you.
            </p>
          </div>

          {/* ================= CONTENT ================= */}

          <div className="mt-12 grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">

            {/* ================= LEFT SIDE ================= */}

            <div className="flex flex-col gap-5">

              {/* ================= HELP CARD ================= */}

              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#35137D] via-[#5420A8] to-[#7B35D1] p-7 text-white shadow-xl shadow-purple-900/20">

                {/* Decorative circle */}
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-purple-400/30" />

                <div className="absolute -bottom-16 right-10 h-40 w-40 rounded-full border border-purple-300/20" />

                <div className="relative z-10 flex items-start gap-5">

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 shadow-inner backdrop-blur-md">
                    <FiMessageCircle className="text-3xl" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold">
                      We’re here to help
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-purple-100">
                      Whether you have a question about lessons,
                      quizzes, AI tutoring, or your learning experience,
                      feel free to contact us.
                    </p>
                  </div>

                </div>
              </div>

              {/* ================= EMAIL CARD ================= */}

              <div className="group relative overflow-hidden rounded-2xl border border-purple-100 bg-white p-6 shadow-md shadow-purple-100/60 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-100">

                <div className="flex items-center gap-5">

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700 transition-all duration-300 group-hover:bg-purple-600 group-hover:text-white">
                    <FiMail className="text-2xl" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#211653]">
                      Email Us
                    </h3>

                    <p className="mt-1 font-semibold text-purple-600">
                      support@mathmentor.com
                    </p>

                    <p className="mt-1 text-sm text-[#7A7394]">
                      We typically reply within 24 hours
                    </p>
                  </div>

                </div>
              </div>

              {/* ================= LOCATION CARD ================= */}

              <div className="group relative overflow-hidden rounded-2xl border border-purple-100 bg-white p-6 shadow-md shadow-purple-100/60 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-100">

                <div className="flex items-center gap-5">

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700 transition-all duration-300 group-hover:bg-purple-600 group-hover:text-white">
                    <FiMapPin className="text-2xl" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#211653]">
                      Location
                    </h3>

                    <p className="mt-1 font-semibold text-purple-600">
                      Sri Lanka
                    </p>

                    <p className="mt-1 text-sm text-[#7A7394]">
                      Proudly supporting students across the country
                    </p>
                  </div>

                </div>
              </div>
            </div>

            {/* ================= RIGHT SIDE FORM ================= */}

            <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100/70 sm:p-8">

              {/* Form Header */}
              <div className="mb-7 flex items-center gap-4">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-purple-400 text-white shadow-lg shadow-purple-300/40">
                  <FiSend className="text-2xl" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-[#211653]">
                    Send us a message
                  </h2>

                  <p className="mt-1 text-sm text-[#7A7394]">
                    Fill in the form below and we'll get back to you.
                  </p>
                </div>

              </div>

              <form onSubmit={handleSubmit}>

                <div className="space-y-5">

                  {/* ================= NAME ================= */}

                  <div>
                    <label className="mb-2 block text-sm font-bold text-[#211653]">
                      Your Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="input h-12 w-full rounded-xl border border-purple-200 bg-white px-4 text-sm text-[#211653] placeholder:text-purple-300 outline-none transition-all duration-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                      required
                    />
                  </div>

                  {/* ================= EMAIL ================= */}

                  <div>
                    <label className="mb-2 block text-sm font-bold text-[#211653]">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="input h-12 w-full rounded-xl border border-purple-200 bg-white px-4 text-sm text-[#211653] placeholder:text-purple-300 outline-none transition-all duration-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                      required
                    />
                  </div>

                  {/* ================= MESSAGE ================= */}

                  <div>
                    <label className="mb-2 block text-sm font-bold text-[#211653]">
                      Your Message
                    </label>

                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className="textarea min-h-40 w-full resize-none rounded-xl border border-purple-200 bg-white px-4 py-3 text-sm text-[#211653] placeholder:text-purple-300 outline-none transition-all duration-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                      required
                    />
                  </div>

                  {/* ================= SEND BUTTON ================= */}

                  <button
                    type="submit"
                    className="btn h-12 min-h-12 w-full rounded-xl border-0 bg-gradient-to-r from-[#5B21B6] to-[#8B3FD9] text-white shadow-lg shadow-purple-300/40 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#4C1D95] hover:to-[#7E22CE] hover:shadow-xl hover:shadow-purple-300/50"
                  >
                    <span className="flex w-full items-center justify-center gap-2">
                      <FiSend className="text-lg" />
                      <span>Send Message</span>
                    </span>
                  </button>

                </div>
              </form>
            </div>
          </div>

          {/* ================= BOTTOM MESSAGE ================= */}

          <div className="mt-14 text-center">

            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-purple-600">
              ♥
            </div>

            <h3 className="text-lg font-bold text-[#211653]">
              Thank you for reaching out to MathMentor.
            </h3>

            <p className="mt-1 text-sm text-[#7A7394]">
              We're excited to help you on your learning journey!
            </p>

          </div>
        </div>

        {/* ================= BOTTOM PURPLE DECORATION ================= */}

        <div className="pointer-events-none absolute -bottom-24 -left-10 h-48 w-72 rounded-full bg-purple-300/40 blur-2xl" />

        <div className="pointer-events-none absolute -bottom-28 -right-10 h-56 w-96 rounded-full bg-purple-400/30 blur-2xl" />
      </main>
    </div>
  );
};

export default Contact;