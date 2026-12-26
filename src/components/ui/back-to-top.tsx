
"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-7 right-7 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#dedbd3] bg-[#faf9f6] text-[#77736c] shadow-sm transition-all duration-500 hover:border-[#b5a38a] hover:bg-[#24231f] hover:text-[#f5f3ee] ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp size={17} strokeWidth={1.7} />
    </button>
  );
}
