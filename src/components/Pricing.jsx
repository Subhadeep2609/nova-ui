import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Section from "./Section";

const plans = [
  {
    name: "Starter",
    monthly: "Free",
    yearly: "Free",
    desc: "Perfect for individuals getting started",
    features: [
      "Basic components",
      "Community support",
      "Responsive layouts",
    ],
  },
  {
    name: "Pro",
    monthly: "$29/mo",
    yearly: "$290/yr",
    desc: "Best for startups & growing teams",
    popular: true,
    features: [
      "All Starter features",
      "Advanced components",
      "Framer Motion animations",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    monthly: "Custom",
    yearly: "Custom",
    desc: "Tailored solutions for large organizations",
    features: [
      "All Pro features",
      "Custom design system",
      "Dedicated support",
      "Team onboarding",
    ],
  },
];

export default function Pricing() {
  const [billing, setBilling] = useState("monthly");

  return (
    <Section
      id="pricing"
      className="relative py-32 px-6 max-w-7xl mx-auto"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl sm:text-5xl font-heading">
          Simple, transparent{" "}
          <span className="text-emerald-400">pricing</span>
        </h2>
        <p className="mt-6 text-gray-400 max-w-xl mx-auto">
          No hidden fees. Upgrade, downgrade, or cancel anytime.
        </p>
      </motion.div>

      {/* Billing toggle */}
      <div className="flex justify-center mb-24">
        <div className="flex items-center gap-2 bg-white/5 p-2 rounded-full border border-white/10">
          <button
            onClick={() => setBilling("monthly")}
            className={`px-6 py-2 rounded-full text-sm transition ${
              billing === "monthly"
                ? "bg-emerald-400 text-black"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Monthly
          </button>

          <button
            onClick={() => setBilling("yearly")}
            className={`px-6 py-2 rounded-full text-sm transition ${
              billing === "yearly"
                ? "bg-emerald-400 text-black"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Yearly <span className="text-xs">(Save 20%)</span>
          </button>
        </div>
      </div>

      {/* Pricing grid */}
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.1 }}
            viewport={{ once: true }}
            className={`relative rounded-3xl p-8 sm:p-10
              bg-gradient-to-b from-white/10 to-white/5
              border border-white/10
              ${
                plan.popular
                  ? "border-emerald-400/40 shadow-xl shadow-black/40"
                  : "hover:border-emerald-400/30"
              }
            `}
          >
            {/* Popular badge */}
            {plan.popular && (
              <span
                className="absolute -top-4 left-1/2 -translate-x-1/2
                bg-gradient-to-r from-emerald-400 to-green-500
                text-black text-xs font-semibold px-4 py-1 rounded-full"
              >
                Most Popular
              </span>
            )}

            {/* Plan name */}
            <h3 className="text-xl font-heading mb-2">
              {plan.name}
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-400 mb-6">
              {plan.desc}
            </p>

            {/* Price */}
            <AnimatePresence mode="wait">
              <motion.p
                key={billing}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="text-5xl font-heading text-emerald-400 mb-8"
              >
                {billing === "monthly"
                  ? plan.monthly
                  : plan.yearly}
              </motion.p>
            </AnimatePresence>

            {/* Features */}
            <ul className="space-y-3 text-sm text-gray-300 mb-10">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-emerald-400">✔</span>
                  {f}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button
              className={
                plan.popular
                  ? "btn-primary w-full"
                  : "btn-outline w-full"
              }
            >
              Get Started
            </button>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
