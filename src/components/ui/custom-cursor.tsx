
"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";

export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();

  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setIsVisible(true);

      const target = event.target;

      if (target instanceof Element) {
        setIsHovering(
          Boolean(
            target.closest(
              'a, button, [role="button"], input[type="submit"], label'
            )
          )
        );
      }
    };

    const handlePointerLeave = () => {
      setIsVisible(false);
      setIsHovering(false);
    };

    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener(
      "mouseleave",
      handlePointerLeave
    );

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handlePointerLeave
      );
    };
  }, [shouldReduceMotion, cursorX, cursorY]);

  return (
    <motion.div
      aria-hidden="true"
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-[9999] rounded-full"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: isHovering ? 42 : 11,
        height: isHovering ? 42 : 11,
        backgroundColor: isHovering
          ? "rgba(181, 163, 138, 0.12)"
          : "#24231f",
        borderWidth: isHovering ? 2 : 0,
        borderColor: "#24231f",
        opacity: isVisible ? 1 : 0,
      }}
      transition={{
        duration: 0.18,
        ease: [0.22, 1, 0.36, 1],
      }}
    />
  );
}
