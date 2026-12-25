import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-neutral-200 py-28 sm:py-36"
    >
      <Container>
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <SectionHeading
            eyebrow="03 / Education"
            title="Academic foundation."
          />

          <div className="border-t border-neutral-200 pt-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-xl font-medium tracking-tight text-neutral-950">
                  Daffodil International University
                </h3>

                <p className="mt-2 text-sm text-neutral-500">
                  BSc in Software Engineering
                </p>
              </div>

              <span className="font-mono text-xs text-neutral-400">
                Expected 2028
              </span>
            </div>

            <p className="mt-7 max-w-xl text-sm leading-7 text-neutral-500">
              Developing a foundation in software engineering, programming,
              problem-solving, and the principles of building reliable
              software systems.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}