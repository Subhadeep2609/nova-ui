import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Section from "./Section";

const testimonials = [
  {
    name: "Aarav Mehta",
    role: "Founder, DevStack",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "NovaUI helped us launch our product twice as fast. The design quality feels premium and intentional.",
  },
  {
    name: "Sarah Williams",
    role: "Product Manager, Flowbit",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Our users instantly noticed the improvement. Clean UI, smooth animations, and great UX decisions.",
  },
  {
    name: "Rohan Gupta",
    role: "CTO, CloudNine",
    avatar: "https://randomuser.me/api/portraits/men/76.jpg",
    text: "This is exactly what modern SaaS products should feel like. Elegant, fast, and well-structured.",
  },
  {
    name: "Emily Chen",
    role: "Design Lead, Pixelly",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    text: "The balance between motion and usability is excellent. Nothing feels overdone.",
  },
  {
    name: "Daniel Ross",
    role: "Startup Advisor",
    avatar: "https://randomuser.me/api/portraits/men/12.jpg",
    text: "NovaUI sets a strong foundation. It looks credible, professional, and investor-ready.",
  },
  {
    name: "Sophia Lee",
    role: "Growth Lead, Launchify",
    avatar: "https://randomuser.me/api/portraits/women/22.jpg",
    text: "Everything feels intentional — spacing, typography, and motion. Very impressive execution.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // number of testimonials shown at once
  const visibleCount = 2;

  // build pairs
  const pairs = [];
  for (let i = 0; i < testimonials.length; i += visibleCount) {
    pairs.push(testimonials.slice(i, i + visibleCount));
  }

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % pairs.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [paused, pairs.length]);

  return (
    <Section className="py-32 px-6 max-w-6xl mx-auto text-center">
      {/* Heading */}
      <h2 className="text-4xl font-heading mb-20">
        Trusted by <span className="text-emerald-400">growing teams</span>
      </h2>

      {/* Cards */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid gap-10 md:grid-cols-2"
          >
            {pairs[index].map((t, i) => (
              <div
                key={i}
                className="bg-gradient-to-b from-white/15 to-white/5
                           backdrop-blur-xl border border-white/10
                           rounded-3xl p-10 text-left shadow-xl"
              >
                <p className="text-gray-100 leading-relaxed mb-8">
                  “{t.text}”
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full border border-white/20"
                  />

                  <div>
                    <p className="font-medium text-white">
                      {t.name}
                    </p>
                    <p className="text-sm text-gray-400">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-12">
        {pairs.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition ${
              i === index
                ? "bg-emerald-400 scale-125"
                : "bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </Section>
  );
}
