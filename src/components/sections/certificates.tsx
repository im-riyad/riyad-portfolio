
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";

const certificates = [
  {
    number: "01",
    title: "Thinking in Object Oriented Programming: Basic Concept",
    issuer: "GoEdu",
    href: "https://goedu.ac/certificate/3e6386808ea749bda2ef990dcf50c098",
  },
  {
    number: "02",
    title: "ChatGPT Basics, Usage and Prospects",
    issuer: "GoEdu",
    href: "https://goedu.ac/certificate/7cf2029ff10d43929131a9be4ed1b33c",
  },
  {
    number: "03",
    title: "Optimization Using Artificial Intelligence: Hill Climbing Algorithm",
    issuer: "GoEdu",
    href: "https://goedu.ac/certificate/dcaa2709154b4cfda692b97cc44addde",
  },
  {
    number: "04",
    title: "Positivity – How To Build Positive Mentality",
    issuer: "GoEdu",
    href: "https://goedu.ac/certificate/4f1de9c7396346879437bbf7f6cf6319",
  },
  {
    number: "05",
    title: "OOPs in Java",
    issuer: "Simplilearn",
    href: "https://simpli-web.app.link/e/GoxDbdx098b",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="border-t border-[var(--border)] py-28 sm:py-36"
    >
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="05 / Certificates"
                title="Learning, documented."
                description="A collection of completed courses and credentials reflecting my continued exploration of technology and personal development."
              />

              <div className="mt-14 border-t border-[var(--border)] pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--subtle)]">
                  Credential overview
                </p>

                <div className="mt-7 flex items-end gap-3">
                  <span className="text-6xl font-medium tracking-[-0.07em] text-[var(--foreground)]">
                    {String(certificates.length).padStart(2, "0")}
                  </span>
                  <span className="pb-2 text-sm text-[var(--muted)]">
                    Completed credentials
                  </span>
                </div>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                    <span className="text-sm text-[var(--muted)]">GoEdu</span>
                    <span className="font-mono text-xs text-[var(--subtle)]">
                      {String(
                        certificates.filter(
                          (certificate) => certificate.issuer === "GoEdu"
                        ).length
                      ).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                    <span className="text-sm text-[var(--muted)]">
                      Simplilearn
                    </span>
                    <span className="font-mono text-xs text-[var(--subtle)]">
                      {String(
                        certificates.filter(
                          (certificate) => certificate.issuer === "Simplilearn"
                        ).length
                      ).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="border-t border-[var(--border)]">
            {certificates.map((certificate, index) => (
              <Reveal key={certificate.number} delay={index * 0.1}>
                <a
                  href={certificate.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${certificate.title} certificate from ${certificate.issuer} (opens in a new tab)`}
                  className="group block border-b border-[var(--border)] px-4 py-7 transition-colors duration-300 hover:bg-[var(--surface-raised)] focus-visible:bg-[var(--surface-raised)] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--foreground)] [@media(hover:none)]:active:bg-[var(--surface)] sm:px-5 sm:py-8"
                >
                  <div className="flex items-start gap-5">
                    <span className="pt-1 font-mono text-xs text-[var(--subtle)] transition-colors duration-300 group-hover:text-[var(--foreground)]">
                      {certificate.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                          {certificate.issuer}
                        </span>
                        <span className="size-1 rounded-full bg-[#b5a38a]" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--subtle)]">
                          Certificate
                        </span>
                      </div>

                      <h3 className="mt-3 max-w-lg text-base font-medium leading-7 tracking-tight text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--muted)] sm:text-lg">
                        {certificate.title}
                      </h3>

                      <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--foreground)]">
                        View credential
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                        >
                          ↗
                        </span>
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
