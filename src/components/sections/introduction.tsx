
import Image from "next/image";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Introduction() {
  return (
    <section
      id="about"
      className="border-t border-neutral-200 py-28 sm:py-36"
    >
      <Container>
        <Reveal className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

          {/* Left — Identity */}
          <div>
            <SectionHeading
              eyebrow="01 / About"
              title="Engineering with curiosity."
            />

            <div className="mt-12 max-w-[280px]">
              <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
                <Image
                  src={`${basePath}/images/portrait.webp`}
                  alt="Portrait of Walid Hassan Riyad"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover"
                />
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                  Walid Hassan Riyad
                </p>

                <span className="font-mono text-[10px] text-neutral-400">
                  SWE / 2028
                </span>
              </div>
            </div>
          </div>

          {/* Right — Introduction */}
          <div className="flex flex-col justify-center lg:pt-16">
            <p className="max-w-2xl text-2xl leading-[1.5] tracking-[-0.035em] text-neutral-900 sm:text-3xl sm:leading-[1.45]">
              I am a Software Engineering student at Daffodil International
              University, Bangladesh, interested in understanding technology and the
              ideas that drive it forward.
            </p>

            <div className="mt-10 max-w-xl space-y-6 border-t border-neutral-200 pt-8">
              <p className="text-base leading-8 text-neutral-500">
                My approach to learning is rooted in exploration,
                experimentation, and practical problem-solving. I enjoy
                understanding how systems work, developing software, and
                turning concepts into meaningful projects.
              </p>

              <p className="text-base leading-8 text-neutral-500">
                Beyond software development, I am particularly interested in
                Artificial Intelligence, Machine Learning, Data Science,
                Cybersecurity, and emerging areas of computing. I see each as
                an opportunity to keep learning, challenge assumptions, and
                explore what comes next.
              </p>
            </div>
          </div>

        </Reveal>
      </Container>
    </section>
  );
}
