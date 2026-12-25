
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";
import { GraduationCap, School } from "lucide-react";

const education = [
  {
    number: "01",
    qualification: "Bachelor of Science",
    field: "Software Engineering",
    institution: "Daffodil International University",
    period: "Expected 2028",
    description:
      "Building a foundation in software engineering, programming, problem-solving, and the principles of developing reliable software systems.",
    status: "Currently studying",
    icon: GraduationCap,
    current: true,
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
    icon: School,
    current: false,
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-neutral-200 py-28 sm:py-36"
    >
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="04 / Education"
                title="Academic foundation."
                description="The academic journey shaping my knowledge, perspective, and approach to learning."
              />

              <div className="mt-16 border-t border-neutral-200 pt-6">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                    Academic timeline
                  </p>
                  <span className="font-mono text-xs text-neutral-400">
                    2023 — 2028
                  </span>
                </div>

                <div className="mt-10 space-y-8">
                  <div className="flex gap-5">
                    <span className="font-mono text-xs text-neutral-400">
                      2023
                    </span>
                    <div>
                      <p className="text-sm font-medium text-neutral-900">
                        Higher Secondary Certificate
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">
                        Science · Completed
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <span className="font-mono text-xs text-neutral-400">
                      2028
                    </span>
                    <div>
                      <p className="text-sm font-medium text-neutral-900">
                        Bachelor of Science
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">
                        Software Engineering · Expected
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 border-t border-neutral-200 pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  Academic direction
                </p>
                <p className="mt-4 max-w-sm text-sm leading-7 text-neutral-500">
                  From a science background to software engineering,
                  continuing to explore the principles behind technology
                  and intelligent systems.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="relative">
            <div className="absolute bottom-10 left-[17px] top-10 w-px bg-neutral-200" />

            <div className="space-y-8">
              {education.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal key={item.number} delay={index * 0.15}>
                    <article className="group relative border border-neutral-200 bg-white p-7 transition-all duration-300 hover:border-neutral-400 hover:bg-neutral-50 sm:p-9">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="relative z-10 flex size-9 items-center justify-center border border-neutral-200 bg-white transition-colors duration-300 group-hover:border-neutral-950">
                            <Icon
                              size={17}
                              strokeWidth={1.5}
                              className="text-neutral-500 transition-colors group-hover:text-neutral-950"
                            />
                          </div>

                          <span className="font-mono text-xs text-neutral-400">
                            {item.number} / 02
                          </span>
                        </div>

                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                          {item.period}
                        </span>
                      </div>

                      <div className="mt-9">
                        <div className="flex flex-wrap items-center gap-3">
                          <span
                            className={`size-1.5 rounded-full ${
                              item.current
                                ? "bg-neutral-950"
                                : "bg-neutral-300"
                            }`}
                          />

                          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-500">
                            {item.status}
                          </span>
                        </div>

                        <h3 className="mt-5 text-2xl font-medium tracking-[-0.04em] text-neutral-950 sm:text-3xl">
                          {item.qualification}
                        </h3>

                        <p className="mt-2 text-base text-neutral-600">
                          {item.field}
                        </p>

                        <div className="mt-7 border-t border-neutral-200 pt-5">
                          <p className="text-sm font-medium text-neutral-900">
                            {item.institution}
                          </p>

                          <p className="mt-4 max-w-lg text-sm leading-7 text-neutral-500">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
