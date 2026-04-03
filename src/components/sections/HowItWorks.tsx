"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";

const steps = [
  {
    num: "01",
    title: "입점 신청",
    desc: "간단한 정보만 입력하면 끝. 심사 후 48시간 내 쇼핑몰이 열립니다.",
    accent: "bg-primary/10 text-primary",
  },
  {
    num: "02",
    title: "상품 등록",
    desc: "디자인만 올리면 POD 제조사가 연결됩니다. 재고 걱정 없이 바로 판매 시작.",
    accent: "bg-accent/10 text-accent",
  },
  {
    num: "03",
    title: "수익 창출",
    desc: "팬이 구매하면 자동 정산. 매출의 50%가 크리에이터 수익으로 직접 입금됩니다.",
    accent: "bg-success/10 text-success",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <p className="text-sm font-medium text-accent tracking-wide uppercase mb-3">
            How it works
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-balance tracking-[-0.02em] mb-14">
            3단계면 충분합니다
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <ScrollReveal key={step.num} delay={i * 0.12}>
              <div className="relative">
                {/* Step number */}
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl font-heading font-extrabold text-lg mb-5 ${step.accent}`}
                >
                  {step.num}
                </div>

                {/* Connecting line (between steps) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-[calc(3rem+1rem)] right-0 h-px bg-border" />
                )}

                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-pretty leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
