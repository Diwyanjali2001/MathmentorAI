import { useState } from "react";
import { FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { toast } from "react-hot-toast";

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
    <div className="min-h-screen px-6 py-16">

      <div className="mx-auto max-w-6xl">

        <div className="text-center">
          <span className="badge badge-primary">
            Contact
          </span>

          <h1 className="mt-4 text-4xl font-bold">
            Get in Touch
          </h1>

          <p className="mt-4 text-base-content/60">
            Have a question about MathMentor? Send us a message.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">

          <div className="space-y-5">

            <div className="flex gap-4 rounded-2xl border border-base-300 p-5">
              <FiMail className="mt-1 text-2xl text-primary" />

              <div>
                <h3 className="font-bold">Email</h3>
                <p className="text-sm text-base-content/60">
                  support@mathmentor.com
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-base-300 p-5">
              <FiMapPin className="mt-1 text-2xl text-primary" />

              <div>
                <h3 className="font-bold">Location</h3>
                <p className="text-sm text-base-content/60">
                  Sri Lanka
                </p>
              </div>
            </div>

          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm"
          >
            <div className="space-y-4">

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="input input-bordered w-full"
                required
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="input input-bordered w-full"
                required
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your Message"
                className="textarea textarea-bordered min-h-40 w-full"
                required
              />

              <button
                type="submit"
                className="btn btn-primary w-full gap-2"
              >
                <FiSend />
                Send Message
              </button>

            </div>
          </form>

        </div>

      </div>

    </div>
  );
};

export default Contact;