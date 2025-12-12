import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-32">
      {/* Background gradient - animated */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        {/* Primary blob */}
        <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 animate-blob blur-3xl">
          <div
            className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-primary to-blue-400 opacity-20"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
        {/* Secondary blob */}
        <div className="absolute -left-40 top-20 -z-10 animate-blob animation-delay-2000 blur-3xl">
          <div
            className="aspect-[1155/678] w-[50rem] bg-gradient-to-tr from-purple-500 to-pink-400 opacity-15"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
        {/* Tertiary blob */}
        <div className="absolute -right-40 top-40 -z-10 animate-blob animation-delay-4000 blur-3xl">
          <div
            className="aspect-[1155/678] w-[45rem] bg-gradient-to-tr from-cyan-400 to-blue-500 opacity-15"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Sparkles className="h-4 w-4" />
            <span>Coming Soon - MVP 개발 중</span>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            웹사이트 QA,{" "}
            <span className="text-gradient">바로</span> 시작하세요
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
            1줄의 코드로 피드백 수집부터 GitHub 연동까지.
            <br className="hidden sm:block" />
            SI 업체, 웹 에이전시, 프리랜서를 위한 QA 관리 도구
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="#cta"
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
            >
              런칭 알림 받기
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#solution"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-base font-semibold transition-colors hover:bg-accent"
            >
              어떻게 작동하나요?
            </Link>
          </div>

          {/* Code Preview */}
          <div className="mt-16">
            <div className="mx-auto max-w-xl overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
              <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <span className="ml-2 text-xs text-muted-foreground">
                  index.html
                </span>
              </div>
              <div className="p-4 text-left">
                <pre className="overflow-x-auto text-sm">
                  <code className="text-muted-foreground">
                    <span className="text-blue-500">&lt;!-- </span>
                    <span className="text-green-600">단 1줄로 시작하세요</span>
                    <span className="text-blue-500"> --&gt;</span>
                    {"\n"}
                    <span className="text-pink-500">&lt;script</span>{" "}
                    <span className="text-orange-500">src</span>=
                    <span className="text-green-600">
                      &quot;https://cdn.baroqa.com/widget.js&quot;
                    </span>
                    <span className="text-pink-500">&gt;&lt;/script&gt;</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-border pt-10">
            <div>
              <div className="text-3xl font-bold text-primary">1줄</div>
              <div className="mt-1 text-sm text-muted-foreground">
                코드로 설치
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">5분</div>
              <div className="mt-1 text-sm text-muted-foreground">
                만에 시작
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">50%</div>
              <div className="mt-1 text-sm text-muted-foreground">
                비용 절감
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
