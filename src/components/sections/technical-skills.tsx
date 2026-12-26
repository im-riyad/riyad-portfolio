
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
      className="border-t border-[var(--border)] py-28 sm:py-36"
    >
      <Container>
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="03 / Technical Skills"
            title="Tools of my craft."
            description="Languages, technologies, and tools I have worked with through coursework and personal projects."
          />

          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--subtle)]">
            13 Technologies
          </span>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <Reveal key={group.number} delay={index * 0.12}>
                <article className="group relative flex h-full flex-col overflow-hidden border border-[var(--border)] bg-[var(--surface-raised)] p-7 transition-[transform,border-color,background-color,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:border-[#c9c1b4] hover:bg-white hover:shadow-[0_18px_45px_rgba(36,35,31,0.045)] [@media(hover:none)]:active:scale-[0.99] [@media(hover:none)]:active:border-[#c9c1b4] [@media(hover:none)]:active:bg-white sm:p-9">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[var(--subtle)]">
                      {group.number} / 04
                    </span>

                    <div className="flex size-11 items-center justify-center border border-[var(--border)] bg-[var(--background)] transition-colors duration-300 group-hover:border-[#c9c1b4] group-hover:bg-[var(--surface)]">
                      <Icon
                        size={21}
                        strokeWidth={1.4}
                        className="text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--foreground)]"
                      />
                    </div>
                  </div>

                  <h3 className="mt-9 text-xl font-medium tracking-[-0.035em] text-[var(--foreground)] sm:text-2xl">
                    {group.category}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-[var(--muted)]">
                    {group.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2 pt-8">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--muted)] transition-[border-color,color,background-color] duration-300 group-hover:border-[#d4cec2] group-hover:bg-[var(--surface-raised)] group-hover:text-[var(--foreground)]"
                      >
                        <span className="size-1.5 rounded-full bg-[#b5a38a]" />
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
