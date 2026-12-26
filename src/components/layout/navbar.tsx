
"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/container";
import { navigation } from "@/data/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  const handleLogoClick = () => {
    setIsOpen(false);
    window.location.assign(basePath || "/");
  };

  const scrollToSection = (href: string) => {
    if (href === "/") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const target = document.getElementById(href.replace("#", ""));

    if (target) {
      const top =
        target.getBoundingClientRect().top +
        window.scrollY -
        80;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      });
    }
  };

  const handleNavigationClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();

    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    if (isMobile && isOpen) {
      setPendingHref(href);
      setIsOpen(false);
      return;
    }

    setIsOpen(false);
    scrollToSection(href);
  };

  const handleMobileMenuExit = () => {
    if (pendingHref) {
      scrollToSection(pendingHref);
      setPendingHref(null);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      <Container>
        <nav
          aria-label="Main navigation"
          className="flex h-20 items-center justify-between"
        >
          <Link
            href="/"
            aria-label="Walid Hassan Riyad — Home"
            onClick={handleLogoClick}
            className="group flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
          >
            <Image
              src={`${basePath}/logo.png`}
              alt="R"
              width={36}
              height={36}
              priority
              className="size-9 object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(event) =>
                  handleNavigationClick(event, item.href)
                }
                className="group relative py-2 text-[13px] text-neutral-500 transition-colors duration-300 hover:text-neutral-950 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              >
                {item.label}
                <span
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-neutral-950 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen(!isOpen)}
            className="flex size-10 items-center justify-center rounded-sm text-neutral-700 transition-colors duration-300 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 md:hidden"
          >
            <motion.span
              animate={{ rotate: isOpen ? 90 : 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.25,
              }}
              className="flex items-center justify-center"
            >
              {isOpen ? (
                <X size={21} strokeWidth={1.5} />
              ) : (
                <Menu size={21} strokeWidth={1.5} />
              )}
            </motion.span>
          </button>
        </nav>

        {/* Mobile navigation */}
        <AnimatePresence
          initial={false}
          onExitComplete={handleMobileMenuExit}
        >
          {isOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={
                shouldReduceMotion
                  ? false
                  : { height: 0, opacity: 0 }
              }
              animate={{ height: "auto", opacity: 1 }}
              exit={{
                height: 0,
                opacity: 0,
                transition: {
                  duration: shouldReduceMotion ? 0.1 : 0.2,
                },
              }}
              transition={{
                duration: shouldReduceMotion ? 0.1 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden border-t border-neutral-200 md:hidden"
            >
              <div className="flex flex-col py-5">
                {navigation.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={(event) =>
                      handleNavigationClick(event, item.href)
                    }
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, x: -8 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.25,
                      delay: shouldReduceMotion ? 0 : index * 0.035,
                    }}
                    className="group flex items-center justify-between py-3 text-sm text-neutral-600 transition-colors duration-300 hover:text-neutral-950 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-neutral-950"
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="text-neutral-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-neutral-950"
                    >
                      ↗
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
