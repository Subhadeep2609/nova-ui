import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "./Section";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  const form = e.target;
  const data = new FormData(form);

  try {
    const res = await fetch("https://formspree.io/f/mgoebzvw", {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json",
      },
    });

    if (res.ok) {
      setSuccess(true);
      form.reset();
    } else {
      alert("Something went wrong. Please try again.");
    }
  } catch (err) {
    alert("Network error. Please try again.");
  } finally {
    setLoading(false);
  }
};


  return (
    <Section
      id="contact"
      className="py-32 px-6 max-w-7xl mx-auto"
    >
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        
        {/* Left content */}
        <div>
          <h2 className="text-4xl sm:text-5xl font-heading mb-6">
            Let’s <span className="text-emerald-400">talk</span>
          </h2>

          <p className="text-gray-400 mb-10 max-w-md">
            Have a question, feedback, or want to work together?
            Drop us a message and we’ll get back to you shortly.
          </p>

          <ul className="space-y-4 text-gray-300">
            <li>✔ Fast response within 24 hours</li>
            <li>✔ No spam, no sales pressure</li>
            <li>✔ Friendly human support</li>
          </ul>
        </div>

        {/* Right card */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {!success ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-gradient-to-b from-white/15 to-white/5
                           backdrop-blur-xl border border-white/10
                           rounded-3xl p-10 shadow-xl"
              >
                <div className="grid gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm mb-2 text-gray-300">
                      Name
                    </label>
                    <input
                      name="name"
                      required
                      type="text"
                      placeholder="Your name"
                      className="w-full rounded-xl bg-black/40 border border-white/10
                                 px-4 py-3 text-white placeholder-gray-500
                                 focus:outline-none focus:ring-2 focus:ring-emerald-400/60"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm mb-2 text-gray-300">
                      Email
                    </label>
                    <input
                      name="email"
                      required
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-black/40 border border-white/10
                                 px-4 py-3 text-white placeholder-gray-500
                                 focus:outline-none focus:ring-2 focus:ring-emerald-400/60"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm mb-2 text-gray-300">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows="4"
                      placeholder="Tell us about your project..."
                      className="w-full rounded-xl bg-black/40 border border-white/10
                                 px-4 py-3 text-white placeholder-gray-500
                                 resize-none
                                 focus:outline-none focus:ring-2 focus:ring-emerald-400/60"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className={`btn-primary w-full py-4 text-base transition
                      ${
                        loading
                          ? "opacity-70 cursor-not-allowed"
                          : ""
                      }
                    `}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-gradient-to-b from-emerald-400/20 to-white/5
                           border border-emerald-400/30
                           rounded-3xl p-12 text-center shadow-xl"
              >
                <div className="text-5xl mb-6">✅</div>
                <h3 className="text-2xl font-heading mb-4">
                  Message sent!
                </h3>
                <p className="text-gray-300">
                  Thanks for reaching out. We’ll get back to you
                  within 24 hours.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
