
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let pageReady = document.readyState === "complete";
    let minimumTimePassed = false;
    let finished = false;

    const finishLoading = () => {
      if (pageReady && minimumTimePassed && !finished) {
        finished = true;
        setIsLoading(false);
      }
    };

    const handlePageLoad = () => {
      pageReady = true;
      finishLoading();
    };

    const minimumTimer = window.setTimeout(() => {
      minimumTimePassed = true;
      finishLoading();
    }, 900);

    const fallbackTimer = window.setTimeout(() => {
      pageReady = true;
      finishLoading();
    }, 5000);

    if (!pageReady) {
      window.addEventListener("load", handlePageLoad, { once: true });
    }

    return () => {
      window.clearTimeout(minimumTimer);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("load", handlePageLoad);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0.1 : 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
          role="status"
          aria-label="Loading website"
        >
          <div className="flex w-full max-w-xs flex-col items-center px-8">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.7 }}
              className="text-6xl font-medium tracking-[-0.09em] text-neutral-950"
            >
            WHR
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: shouldReduceMotion ? 0 : 0.2 }}
              className="mt-5 text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-500"
            >
              Walid Hassan Riyad
            </motion.p>

            <div className="mt-12 h-px w-full overflow-hidden bg-neutral-200">
              {shouldReduceMotion ? (
                <div className="h-full w-full bg-neutral-950" />
              ) : (
                <motion.div
                  className="h-full w-1/3 bg-neutral-950"
                  animate={{ x: ["-100%", "300%"] }}
                  transition={{
                    duration: 1.3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              )}
            </div>

            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-neutral-400">
              Preparing experience
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
