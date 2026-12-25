
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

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
      className="border-t border-neutral-200 py-28 sm:py-36"
    >
      <Container>
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <SectionHeading
            eyebrow="05 / Certificates"
            title="Learning, documented."
            description="A collection of completed courses and credentials reflecting my continued exploration of technology and personal development."
          />

          <div className="border-t border-neutral-200">
            {certificates.map((certificate) => (
              <article
                key={certificate.number}
                className="grid gap-4 border-b border-neutral-200 py-7 sm:grid-cols-[1fr_auto] sm:items-center"
              >
                <div className="flex gap-5">
                  <span className="pt-1 font-mono text-xs text-neutral-400">
                    {certificate.number}
                  </span>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                      {certificate.issuer}
                    </p>

                    <h3 className="mt-2 max-w-lg text-base font-medium leading-7 tracking-tight text-neutral-950">
                      {certificate.title}
                    </h3>
                  </div>
                </div>

                <a
                  href={certificate.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pl-10 text-xs text-neutral-500 transition-colors hover:text-neutral-950 sm:pl-0"
                >
                  View credential <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
