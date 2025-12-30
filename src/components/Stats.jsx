import Section from "./Section";

export default function Stats() {
  return (
    <Section className="py-24 bg-white/5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 text-center">
        <div>
          <h3 className="text-4xl font-heading text-primary">15K+</h3>
          <p className="text-gray-400 mt-2">Active Users</p>
        </div>
        <div>
          <h3 className="text-4xl font-heading text-primary">120+</h3>
          <p className="text-gray-400 mt-2">Companies</p>
        </div>
        <div>
          <h3 className="text-4xl font-heading text-primary">99.9%</h3>
          <p className="text-gray-400 mt-2">Uptime</p>
        </div>
        <div>
          <h3 className="text-4xl font-heading text-primary">24/7</h3>
          <p className="text-gray-400 mt-2">Support</p>
        </div>
      </div>
    </Section>
  );
}
