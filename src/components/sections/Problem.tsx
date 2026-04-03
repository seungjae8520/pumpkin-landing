"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";

const painPoints = [
  {
    title: "쇼핑몰 구축이 너무 어렵다",
    desc: "결제 연동, 도메인, 서버… 기술적 장벽에 막혀 시작도 못 하고 있나요?",
    icon: "🏗️",
    rotate: "-1deg",
  },
  {
    title: "정산이 불투명하다",
    desc: "내 매출이 얼마인지, 수수료가 얼마인지, 정산은 언제 되는지 모르겠나요?",
    icon: "🔍",
    rotate: "0.5deg",
  },
  {
    title: "제조사 찾기가 막막하다",
    desc: "소량 주문제작 가능한 업체를 어디서 찾아야 할지 감이 안 잡히나요?",
    icon: "🏭",
    rotate: "-0.5deg",
  },
  {
    title: "내 브랜드가 묻힌다",
    desc: "대형 마켓 입점하면 내 쇼핑몰이 아니라 그 플랫폼의 하위 페이지가 되지 않나요?",
    icon: "🏷️",
    rotate: "1deg",
  },
];

export function Problem() {
  return (
    <section id="problem" className="py-24 relative">
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <p className="text-sm font-medium text-accent tracking-wide uppercase mb-3">
            Problem
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-balance tracking-[-0.02em] mb-4">
            혹시 이런 경험 있으신가요?
          </h2>
          <p className="text-muted-foreground text-lg text-pretty max-w-xl mb-14">
            5~15만 구독자 크리에이터라면 한 번쯤 겪어봤을 이야기입니다.
          </p>
        </ScrollReveal>

        {/* Pain point cards — slightly rotated for personality */}
        <div className="grid sm:grid-cols-2 gap-5">
          {painPoints.map((point, i) => (
            <ScrollReveal key={point.title} delay={i * 0.1}>
              <div
                className="group relative bg-card border border-border rounded-2xl p-7 hover:-translate-y-0.5 transition-transform duration-150"
                style={{ transform: `rotate(${point.rotate})` }}
              >
                <span className="text-2xl mb-3 block">{point.icon}</span>
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                  {point.title}
                </h3>
                <p className="text-muted-foreground text-sm text-pretty leading-relaxed">
                  {point.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
