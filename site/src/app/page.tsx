import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { Features } from "@/components/Features";
// import { Pricing } from "@/components/Pricing"; // 가격 섹션 - 추후 활성화
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        {/* <Pricing /> */}
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
