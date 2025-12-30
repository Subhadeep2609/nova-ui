import { motion } from "framer-motion";
import Section from "./Section";

const features = [
  {
    title: "Modern Design System",
    desc: "Carefully crafted components with glassmorphism and clean typography.",
  },
  {
    title: "Fast Development",
    desc: "Build pages quickly using reusable React components.",
  },
  {
    title: "Responsive by Default",
    desc: "Perfect experience on desktop, tablet, and mobile.",
  },
  {
    title: "Smooth Animations",
    desc: "Delightful micro-interactions powered by Framer Motion.",
  },
  {
    title: "Production Ready",
    desc: "Clean architecture, scalable, and easy to deploy.",
  },
  {
    title: "Customizable Theme",
    desc: "Easily adapt colors, fonts, and layouts to your brand.",
  },
];

export default function Features() {
  return (
    <Section id="features" className="py-32 px-6 max-w-7xl mx-auto">
      <motion.h2
        className="text-4xl font-heading text-center mb-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Everything you need to <span className="text-emerald-400">launch fast</span>
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-10">
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="glass-card p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading text-xl mb-3 text-emerald-300">
              {f.title}
            </h3>
            <p className="text-gray-400 text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
