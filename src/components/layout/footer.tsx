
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
            className="text-sm text-neutral-500 transition-colors hover:text-neutral-950"
          >
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
