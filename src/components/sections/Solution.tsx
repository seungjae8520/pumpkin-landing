"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";

const features = [
  {
    title: "48시간 독립 쇼핑몰",
    desc: "커스텀 도메인 기반 나만의 브랜드 쇼핑몰. 신청 후 48시간 내 오픈.",
    icon: "🛍️",
    span: "sm:col-span-2 sm:row-span-1",
    highlight: true,
  },
  {
    title: "자동 정산 시스템",
    desc: "토스페이먼츠 지급대행 API로 크리에이터 계좌에 직접 송금. 투명한 실시간 대시보드.",
    icon: "💳",
    span: "",
    highlight: false,
  },
  {
    title: "POD 무재고 제조",
    desc: "주문이 들어오면 제조사가 바로 제작 · 직배송. 재고 부담 제로.",
    icon: "📦",
    span: "",
    highlight: false,
  },
  {
    title: "실시간 매출 대시보드",
    desc: "매출, 주문, 정산 현황을 한눈에. 언제 얼마 들어오는지 실시간 확인.",
    icon: "📊",
    span: "sm:col-span-2",
    highlight: false,
  },
];

export function Solution() {
  return (
    <section id="solution" className="py-24 bg-muted/50 relative grain-overlay">
      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <p className="text-sm font-medium text-accent tracking-wide uppercase mb-3">
            Solution
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-balance tracking-[-0.02em] mb-4">
            PUMPKIN이 전부 해결합니다
          </h2>
          <p className="text-muted-foreground text-lg text-pretty max-w-xl mb-14">
            당신은 콘텐츠에만 집중하세요. 나머지는 우리 몫입니다.
          </p>
        </ScrollReveal>

        {/* Asymmetric bento grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 0.08} className={f.span}>
              <div
                className={`relative h-full rounded-2xl p-7 border transition-transform duration-150 hover:-translate-y-0.5 ${
                  f.highlight
                    ? "bg-primary/[0.06] border-primary/20"
                    : "bg-card border-border"
                }`}
              >
                <span className="text-3xl mb-4 block">{f.icon}</span>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm text-pretty leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
