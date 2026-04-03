# PUMPKIN Design System

> 이 문서의 토큰만 사용한다. 임의 색상/폰트/사이즈 금지.

---

## Brand Concept

**"씨앗에서 수확까지"** — Harvest brand, not pumpkin brand.
PUMP(성장) + KIN(가족/커뮤니티)

## Tone

Editorial(잡지처럼 세련된) + Organic(따뜻한 수확 메타포) 블렌드.
경쟁사 전부 차가운 블루/화이트/다크 → PUMPKIN은 따뜻한 앰버+크림.

---

## Colors (OKLch)

### Light Theme

| Token | Name | OKLch | Hex | Role |
|-------|------|-------|-----|------|
| `--background` | Cream | `oklch(0.98 0.015 85)` | #FFF7ED | 페이지 배경 |
| `--foreground` | Warm Charcoal | `oklch(0.17 0.01 60)` | #1C1917 | 본문 텍스트 |
| `--primary` | Warm Amber | `oklch(0.795 0.16 85)` | #F59E0B | CTA, 주요 액션 |
| `--primary-foreground` | Cream White | `oklch(0.99 0.005 85)` | #FFFBF5 | CTA 텍스트 |
| `--accent` | Deep Persimmon | `oklch(0.62 0.19 45)` | #EA580C | 보조 강조 |
| `--accent-foreground` | Cream White | `oklch(0.99 0.005 85)` | #FFFBF5 | 보조 강조 텍스트 |
| `--muted` | Sand | `oklch(0.955 0.01 85)` | #F5F0E8 | 비활성, 보조 배경 |
| `--muted-foreground` | Warm Gray | `oklch(0.55 0.01 60)` | #78716C | 보조 텍스트 |
| `--card` | Warm White | `oklch(0.99 0.008 85)` | #FFFCF7 | 카드 배경 |
| `--card-foreground` | Warm Charcoal | `oklch(0.17 0.01 60)` | #1C1917 | 카드 텍스트 |
| `--border` | Warm Border | `oklch(0.91 0.015 85)` | #E7E0D5 | 테두리 |
| `--ring` | Amber Ring | `oklch(0.795 0.16 85)` | #F59E0B | 포커스 링 |
| `--destructive` | Error Red | `oklch(0.577 0.245 27.325)` | #DC2626 | 에러 |
| `--success` | Forest Green | `oklch(0.42 0.12 155)` | #166534 | 성공/성장 |

### Domain-Derived Names

| Generic (금지) | Domain Name (사용) |
|---------------|-------------------|
| `--gray-100` | `--sand` |
| `--orange-500` | `--amber` |
| `--orange-700` | `--persimmon` |
| `--green-800` | `--forest` |
| `--gray-900` | `--charcoal` |

---

## Typography

### Font Stack

| Role | Font | Fallback | Weight |
|------|------|----------|--------|
| Display (히어로, 핵심 카피) | **Newsreader** (serif) | Georgia, serif | 500-700 |
| Heading (H1-H2) | **Plus Jakarta Sans** | system-ui, sans-serif | 700-800 |
| Body (H3, 본문, UI) | **Pretendard** | -apple-system, sans-serif | 400-600 |

### Scale (Major Third 1.25x)

| Token | Size | Use |
|-------|------|-----|
| `display` | 3.5rem (56px) | 히어로 헤드라인 |
| `h1` | 2.5rem (40px) | 섹션 타이틀 |
| `h2` | 2rem (32px) | 서브 타이틀 |
| `h3` | 1.5rem (24px) | 카드 타이틀 |
| `body` | 1rem (16px) | 본문 |
| `caption` | 0.875rem (14px) | 보조 텍스트 |

### Rules
- 헤딩: `text-balance` 필수
- 본문: `text-pretty` 필수, 행간 1.7
- 숫자 데이터: `tabular-nums`
- 큰 텍스트 자간: -0.02em
- `letter-spacing` 임의 수정 금지

---

## Spacing

8px 기반 시스템 (Tailwind default).

| Token | Value | Use |
|-------|-------|-----|
| `section-y` | 6rem (96px) | 섹션 간 상하 여백 |
| `section-x` | max 1200px, px-6 | 섹션 좌우 컨테이너 |
| `card-p` | 1.5rem (24px) | 카드 내부 패딩 |
| `gap-grid` | 1.5rem (24px) | 그리드 갭 |

---

## Motion

| Rule | Value |
|------|-------|
| 피드백 (hover, click) | max 150ms |
| 진입 (scroll reveal) | 400-600ms, ease-out |
| 속성 | transform + opacity ONLY |
| 금지 | blur(), backdrop-filter, width, height, margin, padding 애니메이션 |
| 필수 | `prefers-reduced-motion` 존중 |
| 스크롤 리빌 | fade-up (translateY 20-30px) |
| 호버 | translateY(-2px) + shadow 변경 |

---

## Layout

### Anti-Patterns (절대 금지)
- Predictable hero + 3 cards + CTA
- Cookie-cutter card grid (동일 크기/간격)
- 순백 #FFFFFF 배경
- 보라색 그라디언트

### Required Patterns
- 비대칭 그리드 (60:40 또는 70:30) 1개 이상
- 벤토 그리드 (카드 크기 변화)
- 의도적 그리드 이탈 1개 이상
- CSS noise/grain 오버레이
- 세리프 + 산세리프 믹스

---

## Rejected Defaults

| 뻔한 선택 (금지) | PUMPKIN 선택 |
|----------------|-------------|
| Inter / Roboto | Newsreader + Plus Jakarta Sans + Pretendard |
| #FFFFFF 흰 배경 | #FFF7ED 크림 배경 |
| 보라 그라디언트 히어로 | 텍스트 중심 + 앰버 악센트 |
| 3열 균등 카드 | 비대칭 벤토 그리드 |
| #3B82F6 SaaS blue CTA | #F59E0B Warm Amber CTA |
