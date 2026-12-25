
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-neutral-200 py-28 sm:py-36"
    >
      <Container>
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <SectionHeading
            eyebrow="04 / Contact"
            title="Let's connect."
          />

          <div className="max-w-xl">
            <p className="text-lg leading-8 text-neutral-500">
              Have a project, an interesting idea, or an opportunity to
              discuss? I&apos;d be glad to hear from you.
            </p>

            <a
              href="mailto:riyad@walidhassanriyad.swe.bd"
              className="mt-8 inline-flex items-center gap-3 border-b border-neutral-950 pb-2 text-base text-neutral-950 transition-colors hover:text-neutral-500"
            >
              riyad@walidhassanriyad.swe.bd
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
