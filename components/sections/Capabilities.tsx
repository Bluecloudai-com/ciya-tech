import { Section } from "@/components/ui/Section";
import { NumberTile } from "@/components/ui/NumberTile";
import { ColorStrip } from "@/components/ui/ColorStrip";

const capabilities = [
  {
    title: "Custom Development",
    text: "We develop custom digital solutions with robust architectures, ensuring scalable and maintainable software that drives business growth.",
  },
  {
    title: "Information Architecture & Wireframing",
    text: "We create structured, user-friendly frameworks and wireframes for your digital platforms, ensuring seamless navigation and a solid foundation for effective user experiences.",
  },
  {
    title: "User Experience & Journey Design",
    text: "We design intuitive, engaging user experiences that provide smooth navigation, visually appealing design, and align with your brand to deliver the best possible user journey.",
  },
  {
    title: "Event Support & Systems",
    text: "We handle brand activations, RSVP systems, and on-site registration to deliver seamless, unforgettable events with robust technical support.",
  },
];

export function Capabilities() {
  return (
    <Section labelledBy="capabilities-heading" rule>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-sm text-muted">What we do</p>
          <h2 id="capabilities-heading" className="mt-4 text-4xl leading-[1.05] font-semibold sm:text-5xl">
            Built around your business.
          </h2>
          <p className="mt-6 max-w-md text-lg text-muted">
            We develop custom digital solutions, including web platforms and mobile apps, designed to meet your unique
            business needs and drive growth.
          </p>
          <ColorStrip count={capabilities.length} className="mt-10" />
        </div>

        <ol className="border-b border-border lg:col-span-6 lg:col-start-7">
          {capabilities.map((c, i) => (
            <li key={c.title} className="grid grid-cols-[3.5rem_1fr] gap-6 border-t border-border py-8">
              <NumberTile index={i} />
              <div>
                <h3 className="text-2xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-muted">{c.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
