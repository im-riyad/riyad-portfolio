
"use client";

import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";
import { motion, useReducedMotion } from "motion/react";
import {
  BrainCircuit,
  ChartNoAxesCombined,
  ShieldCheck,
  Atom,
} from "lucide-react";

const interests = [
  {
    number: "01",
    title: "Artificial Intelligence",
    description:
      "Exploring intelligent systems, machine learning, and the evolving capabilities of AI.",
    icon: BrainCircuit,
    focus: "Intelligent systems",
  },
  {
    number: "02",
    title: "Data Science",
    description:
      "Understanding data, discovering patterns, and turning information into meaningful insights.",
    icon: ChartNoAxesCombined,
    focus: "Data & insights",
  },
  {
    number: "03",
    title: "Cybersecurity",
    description:
      "Exploring digital security, ethical hacking, and the principles behind identifying and understanding security vulnerabilities.",
    icon: ShieldCheck,
    focus: "Security research",
  },
  {
    number: "04",
    title: "Emerging Technologies",
    description:
      "Following developments in computing and exploring technologies that may shape the future.",
    icon: Atom,
    focus: "Future of computing",
  },
];

export default function Interests() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="interests"
      className="border-t border-neutral-200 py-28 sm:py-36"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="06 / Areas of Interest"
                title="Curiosity beyond code."
                description="Some of the fields and ideas that continue to influence what I learn, explore, and build."
              />

              <div className="mt-12 border-t border-neutral-200 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  Areas of exploration
                </p>

                <p className="mt-5 text-5xl font-medium tracking-[-0.06em] text-neutral-950">
                  04
                </p>

                <p className="mt-2 text-sm text-neutral-500">
                  Fields shaping my curiosity.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {interests.map((interest, index) => {
              const Icon = interest.icon;

              return (
                <Reveal key={interest.number} delay={index * 0.12}>
                  <article className="group flex min-h-[260px] flex-col border border-neutral-200 bg-white p-7 transition-all duration-300 hover:border-neutral-400 hover:bg-neutral-50 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-neutral-400">
                        {interest.number} / 04
                      </span>

                      <motion.div
                        animate={
                          shouldReduceMotion
                            ? {}
                            : {
                                y: [0, -5, 0],
                                rotate: [0, 3, 0, -3, 0],
                              }
                        }
                        transition={{
                          duration: 4 + index * 0.6,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.4,
                        }}
                        className="text-neutral-400 transition-colors duration-300 group-hover:text-neutral-950"
                      >
                        <Icon size={24} strokeWidth={1.4} />
                      </motion.div>
                    </div>

                    <div className="mt-auto pt-12">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                        {interest.focus}
                      </p>

                      <h3 className="mt-3 text-xl font-medium tracking-tight text-neutral-950">
                        {interest.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-neutral-500">
                        {interest.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
