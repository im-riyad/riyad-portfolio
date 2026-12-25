import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

export default function Introduction() {
  return (
    <section id="about" className="border-t border-neutral-200 py-28 sm:py-36">
      <Container>
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <SectionHeading
            eyebrow="01 / About"
            title="Engineering with curiosity."
          />

          <div className="max-w-2xl">
            <p className="text-xl leading-9 tracking-tight text-neutral-800 sm:text-2xl sm:leading-10">
              I am a Software Engineering student at Daffodil International
              University, interested in understanding technology and the ideas
              that drive it forward.
            </p>

            <p className="mt-7 text-base leading-8 text-neutral-500">
              My approach to learning is rooted in exploration, experimentation,
              and practical problem-solving. I enjoy understanding how systems
              work, developing software, and turning concepts into meaningful
              projects.
            </p>

            <p className="mt-5 text-base leading-8 text-neutral-500">
              Beyond software development, I am particularly interested in
              Artificial Intelligence, Machine Learning, Data Science,
              Cybersecurity, and emerging areas of computing. I see each as an
              opportunity to keep learning, challenge assumptions, and explore
              what comes next.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-neutral-200 pt-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  Education
                </p>
                <p className="mt-3 text-sm text-neutral-800">
                  BSc in Software Engineering
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  University
                </p>
                <p className="mt-3 text-sm text-neutral-800">
                  Daffodil International University
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}