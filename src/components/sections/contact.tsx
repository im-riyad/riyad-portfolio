
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import { Mail, Users, GitBranch, Link2 } from "lucide-react";

const contactLinks = [
  {
    label: "Email",
    value: "riyad@walidhassanriyad.swe.bd",
    href: "mailto:riyad@walidhassanriyad.swe.bd",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "Professional profile",
    href: "https://www.linkedin.com/in/mdwalidhassanriyad/",
    icon: Users,
  },
  {
    label: "GitHub",
    value: "Projects and repositories",
    href: "https://github.com/im-riyad",
    icon: GitBranch,
  },
  {
    label: "Lnk.Bio",
    value: "All my links in one place",
    href: "https://lnk.bio/walid.h.riyad",
    icon: Link2,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-neutral-200 py-28 sm:py-36"
    >
      <Container>
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <SectionHeading
            eyebrow="07 / Contact"
            title="Let's connect."
          />

          <div className="max-w-xl">
            <p className="text-lg leading-8 text-neutral-500">
              Have a project, an interesting idea, or an opportunity to
              discuss? I&apos;d be glad to hear from you.
            </p>

            <div className="mt-10 border-t border-neutral-200">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label === "Email" ? undefined : "_blank"}
                  rel={
                    link.label === "Email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="group flex items-center justify-between gap-5 border-b border-neutral-200 py-5">
                  <div className="flex items-center gap-5">
                    <link.icon
                      size={20}
                      strokeWidth={1.5}
                      className="shrink-0 text-neutral-500 transition-colors group-hover:text-neutral-950"
                    />

                    <div>
                      <h3 className="text-sm font-medium text-neutral-950">
                        {link.label}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-500">
                        {link.value}
                      </p>
                    </div>
                  </div>

                  <span className="text-neutral-400 transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-neutral-950">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
