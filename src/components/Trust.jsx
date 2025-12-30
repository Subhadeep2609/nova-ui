import Section from "./Section";

export default function Trust() {
  return (
    <Section className="py-16 text-center text-gray-400">
      <p className="mb-6 text-sm uppercase tracking-widest">
        Trusted by teams worldwide
      </p>
      <div className="flex flex-wrap justify-center gap-10 opacity-60">
        <span>Acme Corp</span>
        <span>GreenTech</span>
        <span>Cloudify</span>
        <span>NextGen</span>
        <span>Launchpad</span>
      </div>
    </Section>
  );
}
