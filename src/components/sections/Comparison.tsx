"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";

const rows = [
  {
    label: "브랜드 독립성",
    pumpkin: "커스텀 도메인 독립 쇼핑몰",
    marpple: "마플샵 서브URL 종속",
    cafe24: "자유롭지만 직접 구축",
    diy: "완전 자유",
  },
  {
    label: "구축 시간",
    pumpkin: "48시간",
    marpple: "심사 대기 1~2주",
    cafe24: "수주~수개월",
    diy: "수개월",
  },
  {
    label: "크리에이터 마진",
    pumpkin: "50%",
    marpple: "실질 15~20%",
    cafe24: "자유 (직접 운영)",
    diy: "자유 (직접 운영)",
  },
  {
    label: "정산 방식",
    pumpkin: "PG 지급대행 자동",
    marpple: "월 1회 수동 신청",
    cafe24: "정산 시스템 없음",
    diy: "직접 구축",
  },
  {
    label: "재고 부담",
    pumpkin: "제로 (POD)",
    marpple: "자체 POD",
    cafe24: "직접 관리",
    diy: "직접 관리",
  },
  {
    label: "초기 비용",
    pumpkin: "0원",
    marpple: "0원",
    cafe24: "기본 무료~",
    diy: "수백만원+",
  },
];

function Check() {
  return (
    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-success/15 text-success text-xs font-bold">
      ✓
    </span>
  );
}

export function Comparison() {
  return (
    <section className="py-24 bg-muted/50">
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <p className="text-sm font-medium text-accent tracking-wide uppercase mb-3">
            Compare
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-balance tracking-[-0.02em] mb-14">
            왜 PUMPKIN인가요?
          </h2>
        </ScrollReveal>

        <ScrollReveal>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 pr-6 font-medium text-muted-foreground w-36"></th>
                  <th className="text-left py-4 px-4 font-heading font-bold text-primary">
                    PUMPKIN
                  </th>
                  <th className="text-left py-4 px-4 font-medium text-muted-foreground">
                    마플샵
                  </th>
                  <th className="text-left py-4 px-4 font-medium text-muted-foreground hidden md:table-cell">
                    카페24
                  </th>
                  <th className="text-left py-4 px-4 font-medium text-muted-foreground hidden lg:table-cell">
                    직접 구축
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-border/50">
                    <td className="py-4 pr-6 font-medium text-foreground">
                      {row.label}
                    </td>
                    <td className="py-4 px-4">
                      <span className="flex items-center gap-2 text-foreground font-medium">
                        <Check /> {row.pumpkin}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {row.marpple}
                    </td>
                    <td className="py-4 px-4 text-muted-foreground hidden md:table-cell">
                      {row.cafe24}
                    </td>
                    <td className="py-4 px-4 text-muted-foreground hidden lg:table-cell">
                      {row.diy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
