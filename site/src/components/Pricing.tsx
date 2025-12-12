import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Free",
    price: "₩0",
    period: "영구 무료",
    description: "개인 프로젝트나 테스트용",
    features: [
      "1개 프로젝트",
      "월 30개 피드백",
      "기본 대시보드",
      "7일간 데이터 보관",
      "커뮤니티 지원",
    ],
    cta: "무료로 시작",
    featured: false,
  },
  {
    name: "Starter",
    price: "₩9,900",
    period: "/월",
    description: "프리랜서 & 소규모 팀",
    features: [
      "3개 프로젝트",
      "무제한 피드백",
      "스크린샷 자동 캡처",
      "30일간 데이터 보관",
      "이메일 지원",
      "GitHub 연동",
    ],
    cta: "Starter 시작",
    featured: true,
  },
  {
    name: "Pro",
    price: "₩29,000",
    period: "/월",
    description: "에이전시 & SI 업체",
    features: [
      "무제한 프로젝트",
      "무제한 피드백",
      "스크린샷 자동 캡처",
      "무제한 데이터 보관",
      "우선 지원",
      "GitHub 연동",
      "Slack/카톡 알림",
      "팀 관리 (5명)",
      "커스텀 브랜딩",
    ],
    cta: "Pro 시작",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-muted/30 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
            가격
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            합리적인 가격, 확실한 가치
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            글로벌 서비스 대비 50% 이상 저렴하게
            <br />
            국내 환경에 최적화된 QA 도구를 사용하세요
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={cn(
                "relative rounded-2xl border bg-card p-8",
                plan.featured
                  ? "border-primary shadow-xl shadow-primary/10"
                  : "border-border"
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                  추천
                </span>
              )}
              <div>
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </div>
              <div className="mt-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="mt-8 space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={cn(
                  "mt-8 w-full rounded-lg py-3 text-sm font-semibold transition-colors",
                  plan.featured
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-border bg-background hover:bg-accent"
                )}
                disabled
              >
                {plan.cta}
                <span className="ml-2 text-xs opacity-70">(출시 예정)</span>
              </button>
            </div>
          ))}
        </div>

        {/* Comparison Table Note */}
        <div className="mt-16 rounded-2xl border border-border bg-card p-8">
          <h3 className="text-lg font-semibold text-center mb-6">
            글로벌 서비스와 비교
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-4 text-left font-medium text-muted-foreground">
                    서비스
                  </th>
                  <th className="pb-4 text-center font-medium text-muted-foreground">
                    시작 가격
                  </th>
                  <th className="pb-4 text-center font-medium text-muted-foreground">
                    한국어
                  </th>
                  <th className="pb-4 text-center font-medium text-muted-foreground">
                    국내 결제
                  </th>
                  <th className="pb-4 text-center font-medium text-muted-foreground">
                    카톡 알림
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border bg-primary/5">
                  <td className="py-4 font-semibold text-primary">바로QA</td>
                  <td className="py-4 text-center font-semibold">₩9,900/월</td>
                  <td className="py-4 text-center text-green-500">✓</td>
                  <td className="py-4 text-center text-green-500">✓</td>
                  <td className="py-4 text-center text-green-500">✓</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4">Marker.io</td>
                  <td className="py-4 text-center">$39/월 (~₩52,000)</td>
                  <td className="py-4 text-center text-red-500">✗</td>
                  <td className="py-4 text-center text-red-500">✗</td>
                  <td className="py-4 text-center text-red-500">✗</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4">BugHerd</td>
                  <td className="py-4 text-center">$33/월 (~₩44,000)</td>
                  <td className="py-4 text-center text-red-500">✗</td>
                  <td className="py-4 text-center text-red-500">✗</td>
                  <td className="py-4 text-center text-red-500">✗</td>
                </tr>
                <tr>
                  <td className="py-4">Userback</td>
                  <td className="py-4 text-center">$49/월 (~₩66,000)</td>
                  <td className="py-4 text-center text-red-500">✗</td>
                  <td className="py-4 text-center text-red-500">✗</td>
                  <td className="py-4 text-center text-red-500">✗</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
