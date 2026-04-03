"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";

const breakdownItems = [
  { label: "크리에이터 수익", pct: "50%", color: "bg-primary", desc: "당신이 가져가는 몫" },
  { label: "제조원가", pct: "36.6%", color: "bg-success", desc: "POD 제조 · 배송" },
  { label: "PUMPKIN 수수료", pct: "10%", color: "bg-accent", desc: "플랫폼 운영" },
  { label: "PG 결제 수수료", pct: "3.4%", color: "bg-muted-foreground", desc: "토스페이먼츠" },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 bg-foreground text-primary-foreground relative overflow-hidden"
    >
      {/* Subtle amber glow */}
      <div
        className="absolute top-0 right-0 w-96 h-96 opacity-[0.08]"
        style={{
          background: "radial-gradient(circle, oklch(0.795 0.16 85), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <p className="text-sm font-medium text-primary tracking-wide uppercase mb-3">
            Pricing
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-balance tracking-[-0.02em] mb-4">
            투명한 수수료, 숨겨진 비용 없음
          </h2>
          <p className="text-primary-foreground/70 text-lg text-pretty max-w-xl mb-14">
            시작은 무료. 판매가 생길 때만 수수료가 발생합니다.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 items-center">
          {/* Left — big number */}
          <ScrollReveal>
            <div className="text-center md:text-left">
              <p className="font-display text-7xl md:text-8xl font-bold text-primary mb-4 tabular-nums">
                10<span className="text-5xl md:text-6xl">%</span>
              </p>
              <p className="text-primary-foreground/70 text-lg">
                판매 수수료, 그게 전부입니다.
              </p>
              <p className="text-primary-foreground/50 text-sm mt-2">
                월정액 없음 · 가입비 없음 · 숨겨진 비용 없음
              </p>
            </div>
          </ScrollReveal>

          {/* Right — breakdown */}
          <ScrollReveal delay={0.15}>
            <div className="space-y-4">
              {/* Visual bar */}
              <div className="flex rounded-xl overflow-hidden h-8 mb-8">
                <div
                  className="bg-primary flex items-center justify-center text-xs font-bold text-foreground"
                  style={{ width: "50%" }}
                >
                  50%
                </div>
                <div
                  className="bg-success flex items-center justify-center text-xs font-bold text-white"
                  style={{ width: "36.6%" }}
                >
                  36.6%
                </div>
                <div
                  className="bg-accent flex items-center justify-center text-xs font-bold text-white"
                  style={{ width: "10%" }}
                >
                  10%
                </div>
                <div
                  className="bg-muted-foreground flex items-center justify-center text-[10px] font-bold text-white"
                  style={{ width: "3.4%" }}
                />
              </div>

              {/* Legend items */}
              {breakdownItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between py-3 border-b border-primary-foreground/10"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-sm ${item.color}`} />
                    <div>
                      <p className="font-medium text-sm">{item.label}</p>
                      <p className="text-primary-foreground/50 text-xs">{item.desc}</p>
                    </div>
                  </div>
                  <span className="font-heading font-bold text-lg tabular-nums">
                    {item.pct}
                  </span>
                </div>
              ))}

              {/* Example calculation */}
              <div className="mt-6 p-4 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10">
                <p className="text-xs text-primary-foreground/50 mb-2">
                  예시: 상품가 30,000원
                </p>
                <div className="flex justify-between text-sm">
                  <span>크리에이터 수령액</span>
                  <span className="font-heading font-bold text-primary tabular-nums">
                    25,680원
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
