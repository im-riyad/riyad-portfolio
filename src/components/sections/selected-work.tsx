
"use client";

import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";
import { trackEvent } from "@/lib/analytics";
import { projects } from "@/data/projects";

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="border-t border-[var(--border)] py-28 sm:py-36"
    >
      <Container>
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="02 / Selected Work"
            title="Things I've been building."
            description="A selection of projects exploring software development, problem-solving, and practical applications of technology."
          />

          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--subtle)]">
            {String(projects.length).padStart(2, "0")} Projects
          </span>
        </Reveal>

        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={index * 0.12}>
              <article className="group flex min-h-[390px] flex-col border border-[var(--border)] bg-[var(--surface-raised)] p-7 transition-[transform,border-color,background-color,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:border-[#c9c1b4] hover:bg-white hover:shadow-[0_18px_45px_rgba(36,35,31,0.055)] [@media(hover:none)]:active:scale-[0.99] [@media(hover:none)]:active:border-[#c9c1b4] [@media(hover:none)]:active:bg-white sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[var(--subtle)]">
                    {project.number} / PROJECT
                  </span>

                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--subtle)] transition-colors duration-300 group-hover:text-[var(--muted)]">
                    {project.category}
                  </span>
                </div>

                <div className="mt-16">
                  <h3 className="text-3xl font-medium tracking-[-0.05em] text-[var(--foreground)] transition-transform duration-500 ease-out group-hover:translate-x-1 sm:text-4xl">
                    {project.title}
                    <span className="text-[#c9c1b4]">.</span>
                  </h3>

                  <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-auto pt-12">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-[var(--border)] px-3 py-1.5 font-mono text-[10px] text-[var(--muted)] transition-colors duration-300 group-hover:border-[#c9c1b4]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-[var(--border)] pt-5">
                    <span className="text-xs text-[var(--subtle)]">
                      Explore repository
                    </span>

                    <a
                      href={project.href}
                      onClick={() =>
                        trackEvent("project_repository_click", {
                          project_name: project.title,
                        })
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[var(--foreground)] transition-all duration-300 hover:gap-3 active:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]"
                    >
                      View project
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      >
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
