import Link from "next/link";
import { Github, Twitter } from "lucide-react";

const footerLinks = {
  product: {
    title: "제품",
    links: [
      { name: "기능", href: "#features" },
      { name: "가격", href: "#pricing" },
      { name: "로드맵", href: "#roadmap" },
    ],
  },
  resources: {
    title: "리소스",
    links: [
      { name: "문서", href: "#docs" },
      { name: "API", href: "#api" },
      { name: "가이드", href: "#guide" },
    ],
  },
  company: {
    title: "회사",
    links: [
      { name: "소개", href: "#about" },
      { name: "블로그", href: "#blog" },
      { name: "문의", href: "#contact" },
    ],
  },
  legal: {
    title: "법적 고지",
    links: [
      { name: "개인정보처리방침", href: "#privacy" },
      { name: "이용약관", href: "#terms" },
    ],
  },
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <span className="font-display text-sm font-bold">Q</span>
              </div>
              <span className="font-display text-lg tracking-tight">바로QA</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              웹사이트 QA 피드백을 효율적으로 관리하는 도구.
              1줄의 코드로 시작하세요.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://github.com/odada-o/baroqa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link
                href="https://twitter.com/baroqa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Links */}
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold">{footerLinks.product.title}</h3>
                <ul className="mt-4 space-y-3">
                  {footerLinks.product.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold">{footerLinks.resources.title}</h3>
                <ul className="mt-4 space-y-3">
                  {footerLinks.resources.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold">{footerLinks.company.title}</h3>
                <ul className="mt-4 space-y-3">
                  {footerLinks.company.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold">{footerLinks.legal.title}</h3>
                <ul className="mt-4 space-y-3">
                  {footerLinks.legal.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} 바로QA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
