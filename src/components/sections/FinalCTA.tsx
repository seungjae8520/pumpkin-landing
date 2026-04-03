"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  return (
    <section className="py-24 bg-muted/50 relative grain-overlay">
      <div className="relative z-10 mx-auto max-w-[800px] px-6 text-center">
        <ScrollReveal>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground text-balance tracking-[-0.02em] mb-6 italic">
            당신의 굿즈,
            <br />
            <span className="text-primary">지금 시작하세요</span>
          </h2>

          <p className="text-muted-foreground text-lg text-pretty max-w-md mx-auto mb-10">
            시작은 무료, 판매가 생길 때만 수수료.
            <br />
            48시간 안에 나만의 쇼핑몰이 열립니다.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base px-10 rounded-xl shadow-lg shadow-primary/20"
            >
              입점 신청하기
            </Button>
            <p className="text-sm text-muted-foreground">
              가입비 0원 · 월정액 0원 · 수수료 10%
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
