import { Check, Globe, Monitor, MousePointer, Link2, Clock } from "lucide-react";

const autoCollectedData = [
  { icon: Globe, label: "현재 페이지 URL" },
  { icon: Monitor, label: "브라우저 정보" },
  { icon: MousePointer, label: "화면 해상도" },
  { icon: Clock, label: "타임스탬프" },
];

const steps = [
  {
    number: "01",
    title: "스크립트 삽입",
    description: "웹사이트에 1줄의 코드만 추가하세요",
  },
  {
    number: "02",
    title: "피드백 작성",
    description: "클라이언트가 웹사이트에서 직접 피드백을 남깁니다",
  },
  {
    number: "03",
    title: "자동 수집",
    description: "URL, 브라우저, 스크린샷이 자동으로 첨부됩니다",
  },
  {
    number: "04",
    title: "대시보드 관리",
    description: "모든 피드백을 한 곳에서 확인하고 처리하세요",
  },
];

export function Solution() {
  return (
    <section id="solution" className="bg-muted/30 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
            솔루션
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            바로QA로 해결하세요
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            복잡한 QA 프로세스를 단순하게.
            <br />
            피드백 수집부터 관리까지 한 곳에서.
          </p>
        </div>

        {/* How it works */}
        <div className="mt-16">
          <div className="grid gap-8 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="absolute left-1/2 top-8 hidden h-0.5 w-full bg-border lg:block" />
                )}
                <div className="relative flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                    {step.number}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Code + Auto Collected Data */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          {/* Code Block */}
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="border-b border-border bg-muted/50 px-4 py-3">
              <span className="text-sm font-medium">설치 코드</span>
            </div>
            <div className="p-6">
              <pre className="overflow-x-auto rounded-lg bg-secondary p-4 text-sm">
                <code>
                  <span className="text-muted-foreground">{`<!-- 바로QA 위젯 -->`}</span>
                  {"\n"}
                  <span className="text-pink-500">&lt;script</span>
                  {"\n"}
                  {"  "}
                  <span className="text-orange-500">src</span>=
                  <span className="text-green-600">&quot;https://cdn.baroqa.com/widget.js&quot;</span>
                  {"\n"}
                  {"  "}
                  <span className="text-orange-500">data-project</span>=
                  <span className="text-green-600">&quot;your-project-id&quot;</span>
                  {"\n"}
                  <span className="text-pink-500">&gt;&lt;/script&gt;</span>
                </code>
              </pre>
              <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-green-500" />
                <span>복사해서 &lt;/body&gt; 앞에 붙여넣기만 하면 끝!</span>
              </div>
            </div>
          </div>

          {/* Auto Collected Data */}
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="border-b border-border bg-muted/50 px-4 py-3">
              <span className="text-sm font-medium">자동 수집 데이터</span>
            </div>
            <div className="p-6">
              <p className="text-muted-foreground">
                클라이언트가 피드백을 작성하면 다음 정보가 자동으로 수집됩니다.
                더 이상 &quot;어느 페이지요?&quot; 물어볼 필요 없어요.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {autoCollectedData.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-lg border border-border bg-background p-3"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-700 dark:text-green-400">
                <Link2 className="h-4 w-4" />
                <span>Phase 2에서 스크린샷 자동 캡처 추가 예정!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
