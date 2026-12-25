"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Container from "@/components/ui/container";
import { navigation } from "@/data/navigation";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative z-50 border-b border-neutral-200 bg-white">
      <Container>
        <nav
          aria-label="Main navigation"
          className="flex h-20 items-center justify-between"
        >
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-neutral-950">
            WHR<span className="text-neutral-400">.</span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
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
                  onClick={() => setIsOpen(false)}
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