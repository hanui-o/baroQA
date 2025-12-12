"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

export function CTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // For now, just show success (실제로는 이메일 수집 API 연동 필요)
    setStatus("success");
    setEmail("");
  };

  return (
    <section id="cta" className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-blue-600 px-6 py-16 sm:px-12 sm:py-24">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          </div>

          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              런칭 소식을 가장 먼저 받아보세요
            </h2>
            <p className="mt-4 text-lg text-white/80">
              MVP 완성 후 무료 체험 기회와 얼리버드 할인을 제공합니다.
              <br />
              지금 이메일을 등록하고 특별 혜택을 받으세요!
            </p>

            {/* Email Form */}
            <form onSubmit={handleSubmit} className="mt-10">
              {status === "success" ? (
                <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-6 py-3 text-white">
                  <Check className="h-5 w-5" />
                  <span>등록되었습니다! 런칭 시 알려드릴게요.</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="이메일 주소를 입력하세요"
                    className="w-full max-w-sm rounded-lg bg-white/10 px-4 py-3 text-white placeholder-white/60 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50 sm:w-80"
                    required
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-primary transition-colors hover:bg-white/90 disabled:opacity-70 sm:w-auto"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        등록 중...
                      </>
                    ) : (
                      <>
                        알림 받기
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>

            {/* Trust Indicators */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4" />
                <span>스팸 없음</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4" />
                <span>언제든 구독 취소</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4" />
                <span>얼리버드 50% 할인</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
