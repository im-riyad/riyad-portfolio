
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";
import {
  Code2,
  PanelsTopLeft,
  Database,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    category: "Programming Languages",
    description: "Languages used to develop software and solve problems.",
    icon: Code2,
    skills: ["C", "Java", "JavaScript"],
  },
  {
    number: "02",
    category: "Web Development",
    description: "Technologies for building modern web experiences.",
    icon: PanelsTopLeft,
    skills: ["HTML", "CSS", "TypeScript", "React", "Next.js"],
  },
  {
    number: "03",
    category: "Database",
    description: "Working with structured data and relational databases.",
    icon: Database,
    skills: ["MySQL"],
  },
  {
    number: "04",
    category: "Development Tools",
    description: "Tools used throughout my development workflow.",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "IntelliJ IDEA"],
  },
];

export default function TechnicalSkills() {
  return (
    <section
      id="skills"
      className="border-t border-neutral-200 py-28 sm:py-36"
    >
      <Container>
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="03 / Technical Skills"
            title="Tools of my craft."
            description="Languages, technologies, and tools I have worked with through coursework and personal projects."
          />

          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
            13 Technologies
          </span>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <Reveal key={group.number} delay={index * 0.12}>
                <article className="group h-full border border-neutral-200 p-7 transition-all duration-300 hover:border-neutral-400 hover:bg-neutral-50 sm:p-9">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-neutral-400">
                      {group.number} / 04
                    </span>

                    <Icon
                      size={25}
                      strokeWidth={1.4}
                      className="text-neutral-400 transition-all duration-300 group-hover:scale-110 group-hover:text-neutral-950"
                    />
                  </div>

                  <h3 className="mt-9 text-xl font-medium tracking-tight text-neutral-950 sm:text-2xl">
                    {group.category}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-6 text-neutral-500">
                    {group.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-700 transition-all duration-200 hover:border-neutral-950 hover:text-neutral-950"
                      >
                        <span className="size-1.5 rounded-full bg-neutral-300" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
