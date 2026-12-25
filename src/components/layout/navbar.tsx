
"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/container";
import { navigation } from "@/data/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleLogoClick = () => {
    setIsOpen(false);
    window.location.assign("/");
  };

  const handleNavigationClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    setIsOpen(false);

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
            className="flex items-center"
          >
            <Image
              src="/logo.png"
              alt="R"
              width={36}
              height={36}
              priority
              className="size-9 object-contain"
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
                className="text-[13px] text-neutral-500 transition-colors duration-200 hover:text-neutral-950"
              >
                {item.label}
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
            className="flex size-10 items-center justify-center text-neutral-700 transition-colors hover:text-neutral-950 md:hidden"
          >
            {isOpen ? (
              <X size={21} strokeWidth={1.5} />
            ) : (
              <Menu size={21} strokeWidth={1.5} />
            )}
          </button>
        </nav>

        {/* Mobile navigation */}
        {isOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-neutral-200 py-5 md:hidden"
          >
            <div className="flex flex-col">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(event) =>
                    handleNavigationClick(event, item.href)
                  }
                  className="py-3 text-sm text-neutral-600 transition-colors hover:text-neutral-950"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
}
