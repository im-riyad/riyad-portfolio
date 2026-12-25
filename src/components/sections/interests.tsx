
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

const interests = [
  {
    number: "01",
    title: "Artificial Intelligence",
    description:
      "Exploring intelligent systems, machine learning, and the evolving capabilities of AI.",
  },
  {
    number: "02",
    title: "Data Science",
    description:
      "Understanding data, discovering patterns, and turning information into meaningful insights.",
  },
  {
    number: "03",
    title: "Cybersecurity",
    description:
      "Exploring digital security, ethical hacking, and the principles behind identifying and understanding security vulnerabilities.",
  },
  {
    number: "04",
    title: "Emerging Technologies",
    description:
      "Following developments in computing and exploring technologies that may shape the future.",
  },
];

export default function Interests() {
  return (
    <section
      id="interests"
      className="border-t border-neutral-200 py-28 sm:py-36"
    >
      <Container>
        <SectionHeading
          eyebrow="05 / Areas of Interest"
          title="Curiosity beyond code."
          description="Some of the fields and ideas that continue to influence what I learn, explore, and build."
        />

        <div className="mt-16 grid gap-x-12 md:grid-cols-2">
          {interests.map((interest) => (
            <article
              key={interest.number}
              className="border-t border-neutral-200 py-8"
            >
              <span className="font-mono text-xs text-neutral-400">
                {interest.number}
              </span>

              <h3 className="mt-5 text-xl font-medium tracking-tight text-neutral-950">
                {interest.title}
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-neutral-500">
                {interest.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
