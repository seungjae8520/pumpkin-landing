"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";

const testimonials = [
  {
    name: "유튜버 A",
    subs: "구독자 8만",
    quote:
      "마플샵에서 옮겼는데, 수수료 구조가 투명해서 좋아요. 진짜 50%가 들어오니까 동기부여가 확 달라져요.",
    metric: "월 250만원",
    metricLabel: "굿즈 수익",
  },
  {
    name: "일러스트레이터 B",
    subs: "인스타 12만",
    quote:
      "쇼핑몰 만드는 거 진짜 하루 만에 끝났어요. 이전에 카페24 시도했다가 한 달 넘게 걸려서 포기했거든요.",
    metric: "48시간",
    metricLabel: "쇼핑몰 오픈",
  },
  {
    name: "버튜버 C",
    subs: "구독자 6만",
    quote:
      "재고 걱정 없이 팬들이 원하는 굿즈를 바로 만들 수 있어서 좋아요. 주문이 들어오면 알아서 배송되니까 편해요.",
    metric: "0원",
    metricLabel: "초기 비용",
  },
];

export function Story() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <p className="text-sm font-medium text-accent tracking-wide uppercase mb-3">
            Creator Stories
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-balance tracking-[-0.02em] mb-4">
            크리에이터들의 이야기
          </h2>
          <p className="text-muted-foreground text-lg text-pretty max-w-xl mb-14">
            PUMPKIN과 함께 굿즈 수익을 만들어가는 크리에이터들.
          </p>
        </ScrollReveal>

        {/* Asymmetric: first card large, others smaller */}
        <div className="grid md:grid-cols-[1.3fr_1fr] gap-5">
          {/* Featured testimonial */}
          <ScrollReveal>
            <div className="relative bg-card border border-border rounded-2xl p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center text-lg font-bold text-primary">
                  {testimonials[0].name[0]}
                </div>
                <div>
                  <p className="font-heading font-bold text-foreground">
                    {testimonials[0].name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonials[0].subs}
                  </p>
                </div>
              </div>

              <blockquote className="text-foreground text-lg leading-relaxed text-pretty mb-8 font-display italic">
                &ldquo;{testimonials[0].quote}&rdquo;
              </blockquote>

              <div className="flex items-baseline gap-2">
                <span className="font-heading text-3xl font-extrabold text-primary tabular-nums">
                  {testimonials[0].metric}
                </span>
                <span className="text-muted-foreground text-sm">
                  {testimonials[0].metricLabel}
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Smaller testimonials */}
          <div className="flex flex-col gap-5">
            {testimonials.slice(1).map((t, i) => (
              <ScrollReveal key={t.name} delay={(i + 1) * 0.1}>
                <div className="bg-card border border-border rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-sm font-bold text-accent">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-heading font-bold text-foreground text-sm">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{t.subs}</p>
                    </div>
                  </div>

                  <blockquote className="text-foreground text-sm leading-relaxed text-pretty mb-4">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-xl font-extrabold text-primary tabular-nums">
                      {t.metric}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {t.metricLabel}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
