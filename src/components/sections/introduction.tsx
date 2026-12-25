
import Image from "next/image";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

export default function Introduction() {
  return (
    <section
      id="about"
      className="border-t border-neutral-200 py-28 sm:py-36"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_0.75fr_1.4fr] lg:gap-12">

          {/* Column 1 — Section heading */}
          <div>
            <SectionHeading
              eyebrow="01 / About"
              title="Engineering with curiosity."
            />
          </div>

          {/* Column 2 — Portrait */}
          <div>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden bg-neutral-100 lg:mx-0">
              <Image
                src="/images/portrait.jpg"
                alt="Portrait of Walid Hassan Riyad"
                fill
                priority
                sizes="(max-width: 1023px) 220px, 28vw"
                className="object-cover"
              />
            </div>

            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
              Walid Hassan Riyad
            </p>
          </div>

          {/* Column 3 — Introduction */}
          <div className="flex flex-col">
            <p className="text-xl leading-9 tracking-tight text-neutral-800 sm:text-2xl sm:leading-10">
              I am a Software Engineering student at Daffodil International
              University, Bangladesh, interested in understanding technology and the ideas
              that drive it forward.
            </p>

            <p className="mt-7 text-base leading-8 text-neutral-500">
              My approach to learning is rooted in exploration,
              experimentation, and practical problem-solving. I enjoy
              understanding how systems work, developing software, and turning
              concepts into meaningful projects.
            </p>

            <p className="mt-6 text-base leading-8 text-neutral-500">
              Beyond software development, I am particularly interested in
              Artificial Intelligence, Machine Learning, Data Science,
              Cybersecurity, and emerging areas of computing. I see each as an
              opportunity to keep learning, challenge assumptions, and explore
              what comes next.
            </p>
          </div>

        </div>
      </Container>
    </section>
  );
}
