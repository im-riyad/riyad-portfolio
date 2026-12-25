
import Container from "@/components/ui/container";

export default function Hero() {
  return (
    <section className="flex min-h-[calc(100svh-80px)] items-end py-24 sm:py-28 lg:py-32">
      <Container>
        <div className="grid w-full gap-14 lg:grid-cols-[1.5fr_0.7fr] lg:items-end lg:gap-20">
          <div>
            <p className="mb-10 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
              Personal Portfolio
            </p>

            <h1 className="text-[clamp(3.5rem,9vw,8.5rem)] font-medium leading-[0.9] tracking-[-0.075em] text-neutral-950">
              Walid Hassan
              <span className="block">Riyad<span className="text-neutral-400">.</span></span>
            </h1>
          </div>

          <div className="max-w-md pb-2 lg:pb-3">
            <div className="mb-7 h-px w-12 bg-neutral-950" />

            <p className="text-lg leading-8 tracking-tight text-neutral-700 sm:text-xl sm:leading-9">
              A software engineering student driven by curiosity, exploring intelligent
              systems, building thoughtful software, and discovering what technology can make possible.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#work"
                className="border-b border-neutral-950 pb-2 text-sm text-neutral-950 transition-colors hover:border-neutral-400 hover:text-neutral-500"
              >
                Explore selected work ↗
              </a>

              <a
                href="#contact"
                className="text-sm text-neutral-500 transition-colors hover:text-neutral-950"
              >
                Get in touch ↗
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-neutral-200 pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
            Software · Research · Exploration
          </p>
        </div>
      </Container>
    </section>
  );
}
