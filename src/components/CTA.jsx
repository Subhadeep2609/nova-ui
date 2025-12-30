import Section from "./Section";

export default function CTA() {
  return (
    <Section
      id="cta"
      className="py-32 text-center relative"
    >
      {/* Background accent */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        <div className="w-[400px] h-[400px] bg-emerald-400/20 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <h2 className="relative text-4xl sm:text-5xl font-heading">
        Start building{" "}
        <span className="text-emerald-400">today</span>
      </h2>

      <p className="mt-6 text-gray-400 max-w-xl mx-auto relative">
        Join thousands of developers building better products.
      </p>

      <div className="mt-10 relative">
        <button className="btn-primary px-8 py-4 text-lg">
          Start Free Trial
        </button>
      </div>
    </Section>
  );
}
