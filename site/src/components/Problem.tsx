import { Mail, MessageCircle, FileSpreadsheet, AlertTriangle, Clock, RefreshCw } from "lucide-react";

const problems = [
  {
    icon: Mail,
    title: "이메일로 받은 수정 요청",
    description: "\"메인 페이지 배너 크기 조정해주세요\" 어디가 문제인지 재확인 필요",
  },
  {
    icon: MessageCircle,
    title: "카톡으로 온 피드백",
    description: "스크린샷은 있는데 URL이 없어서 페이지를 찾아 헤매기",
  },
  {
    icon: FileSpreadsheet,
    title: "엑셀로 정리된 수정사항",
    description: "30개의 피드백, 뭐가 완료됐고 뭐가 남았는지 추적 불가",
  },
  {
    icon: AlertTriangle,
    title: "브라우저 정보 누락",
    description: "\"제 컴퓨터에서는 안 보여요\" - 어떤 브라우저인지 모름",
  },
  {
    icon: Clock,
    title: "중복 확인 시간 낭비",
    description: "같은 피드백이 이메일, 카톡, 회의록에 3번 등장",
  },
  {
    icon: RefreshCw,
    title: "상태 추적의 어려움",
    description: "\"아까 그거 됐나요?\" 물어보는 클라이언트, 확인하는 개발자",
  },
];

export function Problem() {
  return (
    <section className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
            문제점
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            익숙한 상황이신가요?
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            QA 피드백이 여기저기 흩어져 있어서
            <br />
            정작 개발보다 커뮤니케이션에 시간을 더 쓰고 있지 않나요?
          </p>
        </div>

        {/* Problem Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-border bg-card p-6 transition-all hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10 text-red-500">
                <problem.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{problem.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Pain Point Summary */}
        <div className="mt-16 rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">
          <p className="text-xl font-medium">
            프로젝트당 평균{" "}
            <span className="text-red-500 font-bold">20시간</span>을
            <br className="sm:hidden" />
            {" "}QA 커뮤니케이션에 낭비하고 있습니다
          </p>
          <p className="mt-2 text-muted-foreground">
            * SI 프로젝트 PM 50명 대상 설문조사 결과
          </p>
        </div>
      </div>
    </section>
  );
}
