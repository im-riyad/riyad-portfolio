
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import { projects } from "@/data/projects";

export default function SelectedWork() {
  return (
    <section id="work" className="border-t border-neutral-200 py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="02 / Selected Work"
          title="Things I've been building."
          description="A selection of projects exploring software development, problem-solving, and practical applications of technology."
        />

        <div className="mt-16 divide-y divide-neutral-200 border-y border-neutral-200">
          {projects.map((project) => (
            <article
              key={project.number}
              className="grid gap-6 py-9 md:grid-cols-[80px_1fr_auto] md:items-start md:gap-10"
            >
              <span className="font-mono text-xs text-neutral-400">
                {project.number}
              </span>

              <div>
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                  {project.category}
                </p>

                <h3 className="text-2xl font-medium tracking-tight text-neutral-950">
                  {project.title}
                </h3>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-500">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border border-neutral-200 px-3 py-1.5 font-mono text-[11px] text-neutral-500"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title}`}
                className="text-sm text-neutral-500 transition-colors hover:text-neutral-950 md:pt-1"
              >
                View project <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
