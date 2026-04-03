"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "사업자등록이 필요한가요?",
    a: "네, PG사 서브몰 등록을 위해 사업자등록이 필요합니다. 대부분의 5~15만 구독자 크리에이터는 이미 사업자를 보유하고 있으며, 미보유 시 온보딩 과정에서 등록 가이드를 제공합니다.",
  },
  {
    q: "어떤 굿즈를 만들 수 있나요?",
    a: "티셔츠, 후드, 에코백, 머그컵, 폰케이스, 아크릴 키링, 스티커 세트 등 POD(주문제작) 가능한 전 품목을 지원합니다. 제조사 파트너가 직접 제작하고 배송합니다.",
  },
  {
    q: "정산은 언제 되나요?",
    a: "결제 후 D+2~3 영업일에 토스페이먼츠 지급대행 시스템을 통해 크리에이터 계좌로 직접 송금됩니다. PUMPKIN 통장을 거치지 않으므로 안전합니다.",
  },
  {
    q: "초기 비용이 정말 없나요?",
    a: "네, 0원입니다. 월정액도, 가입비도 없습니다. 실제 판매가 일어날 때만 수수료 10%가 발생합니다.",
  },
  {
    q: "쇼핑몰 디자인을 커스텀할 수 있나요?",
    a: "테마 선택, 로고/배너 업로드, 컬러 설정이 가능합니다. 커스텀 도메인(예: shop.내브랜드.com)도 연결할 수 있어 완전한 브랜드 독립성을 보장합니다.",
  },
  {
    q: "마플샵에서 옮길 수 있나요?",
    a: "네, PUMPKIN은 크리에이터의 브랜드 독립을 지원합니다. 기존 디자인 파일만 있으면 빠르게 이전할 수 있으며, 마진율도 마플샵 실질 15~20% 대비 50%로 크게 향상됩니다.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-[800px] px-6">
        <ScrollReveal>
          <p className="text-sm font-medium text-accent tracking-wide uppercase mb-3">
            FAQ
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-balance tracking-[-0.02em] mb-14">
            자주 묻는 질문
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Accordion className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:text-primary transition-colors duration-150 py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-pretty leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  );
}
