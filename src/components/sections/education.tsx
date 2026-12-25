
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

const education = [
  {
    number: "01",
    qualification: "Bachelor of Science",
    field: "Software Engineering",
    institution: "Daffodil International University, Balngladesh",
    period: "Expected 2028",
    description:
      "Building a foundation in software engineering, programming, problem-solving, and the principles of developing reliable software systems.",
    status: "Currently studying",
  },
  {
    number: "02",
    qualification: "Higher Secondary Certificate",
    field: "Science",
    institution: "Savar Model College",
    period: "2023",
    description:
      "Completed higher secondary education with a focus on the science group.",
    status: "Completed",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-neutral-200 py-28 sm:py-36"
    >
      <Container>
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <SectionHeading
            eyebrow="04 / Education"
            title="Academic foundation."
            description="The academic journey shaping my knowledge, perspective, and approach to learning."
          />

          <div className="border-t border-neutral-200">
            {education.map((item) => (
              <article
                key={item.number}
                className="group grid gap-5 border-b border-neutral-200 py-9 sm:grid-cols-[48px_1fr] sm:gap-7"
              >
                <span className="font-mono text-xs text-neutral-400 transition-colors group-hover:text-neutral-950">
                  {item.number}
                </span>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                      {item.status}
                    </span>

                    <span className="font-mono text-xs text-neutral-400">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-medium tracking-tight text-neutral-950 sm:text-2xl">
                    {item.qualification}
                  </h3>

                  <p className="mt-2 text-sm text-neutral-600">
                    {item.field}
                  </p>

                  <p className="mt-4 text-sm font-medium text-neutral-800">
                    {item.institution}
                  </p>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-500">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
