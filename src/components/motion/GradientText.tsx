"use client";

import { motion, useReducedMotion } from "framer-motion";

interface GradientTextProps {
  children: string;
  className?: string;
  delay?: number;
}

export function GradientText({
  children,
  className = "",
  delay = 0,
}: GradientTextProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.span
      className={`relative inline-block ${className}`}
      initial={{ opacity: 0, filter: "blur(6px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      <span
        className="bg-clip-text text-transparent"
        style={{
          backgroundImage: shouldReduceMotion
            ? "linear-gradient(135deg, oklch(0.795 0.16 85), oklch(0.62 0.19 45))"
            : undefined,
        }}
      >
        {!shouldReduceMotion && (
          <span
            className="bg-clip-text text-transparent animate-gradient-flow"
            style={{
              backgroundSize: "200% 200%",
              backgroundImage:
                "linear-gradient(135deg, oklch(0.795 0.16 85) 0%, oklch(0.62 0.19 45) 33%, oklch(0.795 0.16 85) 66%, oklch(0.62 0.19 45) 100%)",
            }}
          >
            {children}
          </span>
        )}
        {shouldReduceMotion && children}
      </span>
    </motion.span>
  );
}
