"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BlurText } from "@/components/motion/BlurText";
import { GradientText } from "@/components/motion/GradientText";
import { FloatingElements } from "@/components/motion/FloatingElements";
import { MagneticButton } from "@/components/motion/MagneticButton";

const proofItems = [
  { label: "크리에이터 마진 50%", icon: "💰" },
  { label: "48시간 쇼핑몰 오픈", icon: "⚡" },
  { label: "재고 부담 제로", icon: "📦" },
];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const dur = shouldReduceMotion ? 0 : 0.6;

  return (
    <section className="relative min-h-dvh flex items-center justify-center overflow-hidden grain-overlay">
      {/* Floating background elements */}
      <FloatingElements />

      {/* Ambient gradient blobs */}
      <div
        className="absolute top-1/4 -right-32 w-[600px] h-[600px] rounded-full opacity-[0.07] blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.795 0.16 85), transparent 60%)",
        }}
      />
      <div
        className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full opacity-[0.05] blur-2xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.42 0.12 155), transparent 60%)",
        }}
      />
      <div
        className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full opacity-[0.04] blur-2xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.62 0.19 45), transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 pt-24 pb-16 md:pt-32 md:pb-24">
        {/* Asymmetric layout: 65/35 */}
        <div className="grid md:grid-cols-[1fr_0.45fr] gap-12 items-center">
          <div>
            {/* Eyebrow — blur reveal */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, delay: 0.1 }}
            >
              <span className="inline-block text-sm font-semibold text-accent tracking-widest uppercase mb-8 border border-accent/20 rounded-full px-4 py-1.5 bg-accent/5">
                크리에이터 굿즈 올인원 플랫폼
              </span>
            </motion.div>

            {/* Display headline — BlurText + GradientText */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-[3.75rem] leading-[1.12] font-semibold text-foreground text-balance tracking-[-0.025em] mb-7">
              <BlurText text="크리에이터의 굿즈," delay={0.3} />
              <br />
              <span className="inline-flex items-baseline gap-2 flex-wrap">
                <GradientText delay={0.7} className="italic">
                  씨앗
                </GradientText>
                <BlurText text="에서" delay={0.85} />
                <GradientText delay={0.95} className="italic">
                  수확
                </GradientText>
                <BlurText text="까지" delay={1.1} />
              </span>
            </h1>

            {/* Subheadline */}
            <motion.p
              className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed max-w-lg mb-9"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, delay: 1.2 }}
            >
              쇼핑몰 구축 · 결제 · 정산 · 제조 · 배송,
              <br className="hidden sm:block" />
              전부 우리가 해결합니다.
              <br className="hidden sm:block" />
              당신은{" "}
              <strong className="text-foreground font-semibold">
                콘텐츠에만 집중
              </strong>
              하세요.
            </motion.p>

            {/* CTA pair — magnetic effect */}
            <motion.div
              className="flex flex-wrap gap-4 mb-11"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur, delay: 1.4 }}
            >
              <MagneticButton strength={0.25}>
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base px-9 py-6 rounded-2xl shadow-xl shadow-primary/25 transition-shadow duration-150 hover:shadow-2xl hover:shadow-primary/30"
                >
                  입점 신청하기
                </Button>
              </MagneticButton>
              <MagneticButton strength={0.15}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border text-foreground hover:bg-muted font-semibold text-base px-9 py-6 rounded-2xl"
                >
                  서비스 둘러보기
                </Button>
              </MagneticButton>
            </motion.div>

            {/* Social proof badges — staggered entrance */}
            <div className="flex flex-wrap gap-3">
              {proofItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: 1.6 + i * 0.1,
                    ease: "easeOut",
                  }}
                >
                  <Badge
                    variant="secondary"
                    className="bg-card text-foreground font-medium text-sm px-4 py-2.5 rounded-xl border border-border shadow-sm"
                  >
                    <span className="mr-2">{item.icon}</span>
                    {item.label}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right side — animated geometric pumpkin mark */}
          <motion.div
            className="hidden md:flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="relative w-72 h-72">
              {/* Outer glow */}
              <div
                className="absolute -inset-8 rounded-full blur-2xl opacity-[0.12]"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.795 0.16 85), transparent 60%)",
                }}
              />

              {/* Concentric rings — animated */}
              <motion.div
                className="absolute inset-0 rounded-full border-[2px] border-primary/15"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-5 rounded-full border-[2px] border-primary/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-10 rounded-full border-[2px] border-primary/30 border-dashed"
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-16 rounded-full border-[2px] border-primary/40" />
              <div className="absolute inset-[5.2rem] rounded-full bg-primary/10 animate-gentle-pulse" />
              <div className="absolute inset-[6rem] rounded-full bg-primary/15 flex items-center justify-center">
                {/* Center text */}
                <span className="font-heading text-xs font-extrabold text-primary/60 tracking-widest">
                  PUMP<span className="font-semibold">KIN</span>
                </span>
              </div>

              {/* Stem */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-5 w-3 h-10 bg-success/50 rounded-full" />
              {/* Leaf */}
              <motion.div
                className="absolute -top-3 left-[calc(50%+8px)]"
                animate={{ rotate: [28, 35, 28] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div
                  className="w-7 h-5 bg-success/35 rounded-[50%]"
                  style={{ borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%" }}
                />
              </motion.div>

              {/* Orbiting dots */}
              <motion.div
                className="absolute top-1/2 left-1/2"
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                style={{ width: 0, height: 0 }}
              >
                <div
                  className="absolute w-2 h-2 rounded-full bg-primary/40"
                  style={{ transform: "translate(-1px, -145px)" }}
                />
              </motion.div>
              <motion.div
                className="absolute top-1/2 left-1/2"
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{ width: 0, height: 0 }}
              >
                <div
                  className="absolute w-1.5 h-1.5 rounded-full bg-accent/30"
                  style={{ transform: "translate(-0.75px, -120px)" }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
