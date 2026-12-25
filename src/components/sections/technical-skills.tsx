
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

const skillGroups = [
  {
    number: "01",
    category: "Programming Languages",
    skills: ["C", "Java", "JavaScript"],
  },
  {
    number: "02",
    category: "Web Development",
    skills: ["HTML", "CSS", "TypeScript", "React", "Next.js"],
  },
  {
    number: "03",
    category: "Database",
    skills: ["MySQL"],
  },
  {
    number: "04",
    category: "Development Tools",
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
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <SectionHeading
            eyebrow="03 / Technical Skills"
            title="Tools of my craft."
            description="Languages, technologies, and tools I have worked with through coursework and personal projects."
          />

          <div className="border-t border-neutral-200">
            {skillGroups.map((group) => (
              <div
                key={group.number}
                className="grid gap-4 border-b border-neutral-200 py-7 sm:grid-cols-[48px_1fr] sm:gap-7"
              >
                <span className="font-mono text-xs text-neutral-400">
                  {group.number}
                </span>

                <div>
                  <h3 className="text-sm font-medium text-neutral-950">
                    {group.category}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-sm text-neutral-500 transition-colors duration-200 hover:text-neutral-950"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
