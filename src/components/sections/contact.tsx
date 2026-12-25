
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";
import {
  Mail,
  Users,
  Code2,
  Link2,
  ArrowUpRight,
} from "lucide-react";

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
    icon: Code2,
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
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="07 / Contact"
                title="Let's start a conversation."
                description="Good ideas begin with a conversation. I'm always open to connecting, exchanging ideas, and exploring meaningful opportunities."
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <div className="flex items-center justify-between border-b border-neutral-200 pb-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  Find me online
                </p>

                <span className="font-mono text-xs text-neutral-400">
                  04 Platforms
                </span>
              </div>
            </Reveal>

            <div>
              {contactLinks.map((link, index) => {
                const Icon = link.icon;

                return (
                  <Reveal key={link.label} delay={index * 0.1}>
                    <a
                      href={link.href}
                      target={link.label === "Email" ? undefined : "_blank"}
                      rel={
                        link.label === "Email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="group flex items-center justify-between gap-5 border-b border-neutral-200 py-7 transition-colors duration-300 hover:bg-neutral-50"
                    >
                      <div className="flex min-w-0 items-center gap-5">
                        <span className="font-mono text-xs text-neutral-400">
                          0{index + 1}
                        </span>

                        <div className="flex size-10 shrink-0 items-center justify-center border border-neutral-200 bg-white transition-colors duration-300 group-hover:border-neutral-950">
                          <Icon
                            size={18}
                            strokeWidth={1.5}
                            className="text-neutral-500 transition-colors group-hover:text-neutral-950"
                          />
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-sm font-medium text-neutral-950">
                            {link.label}
                          </h3>

                          <p className="mt-1 truncate text-sm text-neutral-500">
                            {link.value}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.5}
                        className="shrink-0 text-neutral-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-neutral-950"
                      />
                    </a>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        <Reveal>
          <div className="mt-24 border-t border-neutral-200 pt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
              End of page / Beginning of a conversation
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
