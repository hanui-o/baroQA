import {
  MessageSquare,
  Camera,
  LayoutDashboard,
  Github,
  Bell,
  Users,
  Zap,
  Shield,
  Palette,
} from "lucide-react";
import { cn } from "@/lib/utils";

const mvpFeatures = [
  {
    icon: MessageSquare,
    title: "플로팅 위젯",
    description: "웹사이트 우측 하단에 고정되는 피드백 버튼",
    available: true,
  },
  {
    icon: Zap,
    title: "자동 정보 수집",
    description: "URL, 브라우저, 해상도 자동 수집",
    available: true,
  },
  {
    icon: LayoutDashboard,
    title: "관리자 대시보드",
    description: "피드백 목록 조회, 상태 변경, 삭제",
    available: true,
  },
  {
    icon: Shield,
    title: "안전한 데이터",
    description: "Supabase RLS로 프로젝트별 데이터 격리",
    available: true,
  },
];

const saasFeatures = [
  {
    icon: Camera,
    title: "스크린샷 자동 캡처",
    description: "html2canvas로 현재 화면 자동 저장",
    available: false,
  },
  {
    icon: Github,
    title: "GitHub 연동",
    description: "피드백을 GitHub Issue로 자동 생성",
    available: false,
  },
  {
    icon: Bell,
    title: "실시간 알림",
    description: "Slack, 카카오톡으로 즉시 알림",
    available: false,
  },
  {
    icon: Users,
    title: "팀 관리",
    description: "팀원 초대, 권한 관리 기능",
    available: false,
  },
  {
    icon: LayoutDashboard,
    title: "칸반 보드",
    description: "드래그앤드롭으로 상태 관리",
    available: false,
  },
  {
    icon: Palette,
    title: "커스텀 테마",
    description: "브랜드에 맞는 위젯 색상 설정",
    available: false,
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
            기능
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            필요한 기능만, 심플하게
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            복잡한 기능은 빼고, 정말 필요한 것만 담았습니다
          </p>
        </div>

        {/* MVP Features */}
        <div className="mt-16">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {mvpFeatures.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>

        {/* SaaS Features - 추후 활성화
        <div className="mt-20">
          <div className="flex items-center gap-3 mb-8">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Phase 2: SaaS
            </span>
            <span className="text-sm text-muted-foreground">출시 예정</span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {saasFeatures.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
        */}
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  available,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  available: boolean;
}) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border bg-card p-6 transition-all hover:shadow-lg",
        available
          ? "border-green-500/20 hover:border-green-500/40"
          : "border-border hover:border-primary/40"
      )}
    >
      {!available && (
        <span className="absolute right-4 top-4 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
          예정
        </span>
      )}
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-lg",
          available ? "bg-green-500/10 text-green-600" : "bg-primary/10 text-primary"
        )}
      >
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
