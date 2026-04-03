"use client";

import { motion, useReducedMotion } from "framer-motion";

interface FloatingShape {
  size: number;
  x: string;
  y: string;
  delay: number;
  duration: number;
  color: string;
  type: "circle" | "ring" | "seed";
}

const shapes: FloatingShape[] = [
  { size: 8, x: "15%", y: "20%", delay: 0, duration: 6, color: "oklch(0.795 0.16 85 / 0.15)", type: "circle" },
  { size: 12, x: "80%", y: "15%", delay: 1.5, duration: 7, color: "oklch(0.62 0.19 45 / 0.1)", type: "ring" },
  { size: 6, x: "70%", y: "60%", delay: 0.5, duration: 5.5, color: "oklch(0.42 0.12 155 / 0.12)", type: "seed" },
  { size: 10, x: "25%", y: "70%", delay: 2, duration: 8, color: "oklch(0.795 0.16 85 / 0.1)", type: "ring" },
  { size: 5, x: "55%", y: "35%", delay: 1, duration: 6.5, color: "oklch(0.62 0.19 45 / 0.08)", type: "circle" },
  { size: 14, x: "90%", y: "75%", delay: 3, duration: 9, color: "oklch(0.795 0.16 85 / 0.06)", type: "ring" },
  { size: 7, x: "40%", y: "85%", delay: 0.8, duration: 7, color: "oklch(0.42 0.12 155 / 0.08)", type: "seed" },
  { size: 4, x: "10%", y: "50%", delay: 2.5, duration: 5, color: "oklch(0.795 0.16 85 / 0.12)", type: "circle" },
];

function Shape({ shape }: { shape: FloatingShape }) {
  const baseStyle = {
    width: shape.size,
    height: shape.size,
    left: shape.x,
    top: shape.y,
  };

  if (shape.type === "ring") {
    return (
      <div
        className="absolute rounded-full border-2"
        style={{
          ...baseStyle,
          width: shape.size * 2,
          height: shape.size * 2,
          borderColor: shape.color,
        }}
      />
    );
  }

  if (shape.type === "seed") {
    return (
      <div
        className="absolute rounded-full"
        style={{
          ...baseStyle,
          width: shape.size,
          height: shape.size * 1.6,
          backgroundColor: shape.color,
          borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
        }}
      />
    );
  }

  return (
    <div
      className="absolute rounded-full"
      style={{
        ...baseStyle,
        backgroundColor: shape.color,
      }}
    />
  );
}

export function FloatingElements() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {shapes.map((shape, i) => (
          <Shape key={i} shape={shape} />
        ))}
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: shape.x, top: shape.y }}
          animate={{
            y: [0, -15, 0, 10, 0],
            x: [0, 5, 0, -5, 0],
            rotate: [0, 3, 0, -3, 0],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Shape shape={shape} />
        </motion.div>
      ))}
    </div>
  );
}
