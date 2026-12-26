
import Link from "next/link";
import Container from "@/components/ui/container";

export default function NotFound() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <main className="flex min-h-[calc(100svh-80px)] items-center py-24 sm:py-32">
      <Container>
        <div className="max-w-3xl">
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.24em] text-[#9a7954]">
            Page not found
          </p>

          <h1 className="text-[clamp(6rem,18vw,13rem)] font-medium leading-[0.8] tracking-[-0.09em] text-[#242321]">
            404
          </h1>

          <div className="mt-12 max-w-md">
            <h2 className="text-xl font-medium tracking-tight text-[#242321] sm:text-2xl">
              Nothing to see here.
            </h2>

            <p className="mt-4 text-sm leading-7 text-neutral-500 sm:text-base">
              The page you&apos;re looking for doesn&apos;t exist or may
              have been moved. Let&apos;s get you back on track.
            </p>

            <Link
              href={basePath || "/"}
              className="group mt-9 inline-flex items-center gap-3 border-b border-[#b59a78] pb-2 text-sm font-medium text-[#242321] transition-colors duration-300 hover:border-[#242321] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              Back to homepage
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
