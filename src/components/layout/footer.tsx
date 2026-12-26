
import Container from "@/components/ui/container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-white">
      <Container>
        <div className="flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-neutral-500">
            © {year} Walid Hassan Riyad. All rights reserved.
          </p>

          <a
            href="mailto:riyad@walidhassanriyad.swe.bd"
            className="group inline-flex w-fit items-center gap-2 text-sm text-neutral-500 transition-colors duration-300 hover:text-neutral-950 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
          >
            Get in touch
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
