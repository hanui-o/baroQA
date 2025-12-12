# 🚀 바로QA (BaroQA)

> 웹사이트에서 **'바로'** QA 피드백을 남기고, **'바로바로'** 처리하는 B2B SaaS 플랫폼

[![License](https://img.shields.io/badge/license-TBD-blue.svg)](LICENSE)
[![Status](https://img.shields.io/badge/status-Planning-yellow.svg)]()

---

## 💡 프로젝트 소개

### 무엇을 하는 서비스인가요?

**바로QA**는 웹사이트 QA 피드백을 효율적으로 관리하는 도구입니다.

**기존 문제점**:
- 클라이언트의 수정 요청이 이메일, 카톡, PPT, 엑셀 등으로 파편화
- 개발자가 "어디가 문제인지" 재확인하느라 시간 낭비
- 브라우저 환경, 해상도 등 정보 누락으로 버그 재현 불가

**바로QA 솔루션**:
```html
<!-- 단 1줄의 코드로 시작 -->
<script src="https://cdn.baroqa.com/widget.js"></script>
```

고객사 웹사이트에 위 스크립트만 삽입하면:
1. ✅ 클라이언트가 웹사이트에서 직접 피드백 작성
2. ✅ 스크린샷, URL, 브라우저 정보 자동 수집
3. ✅ 개발사는 대시보드에서 실시간 관리
4. ✅ GitHub Issue로 자동 연동

---

## 🎯 타깃 고객

| 고객 유형 | 페인 포인트 |
|----------|------------|
| **SI 업체** | 클라이언트와의 수정사항 커뮤니케이션 비효율 |
| **웹 에이전시** | 여러 프로젝트의 피드백 관리 복잡성 |
| **프리랜서 개발자** | 저렴하고 간단한 피드백 도구 필요 |

---

## ⚡ 주요 기능

### Phase 1: MVP (7일 개발 계획)
- [x] **플로팅 위젯**: 우측 하단 고정 버튼
- [x] **피드백 폼**: 내용, 이름, 이메일 입력
- [x] **자동 수집**: URL, 브라우저, 해상도
- [x] **관리자 대시보드**: 목록 조회, 상태 변경, 삭제

### Phase 2: SaaS (4주 개발 계획)
- [ ] **핀포인트 모드**: 클릭한 위치에 메모 남기기
- [ ] **스크린샷 자동 캡처**: html2canvas
- [ ] **멀티테넌시**: 회원가입, 프로젝트별 관리
- [ ] **칸반 보드**: 드래그앤드롭 UI
- [ ] **GitHub 연동**: Issue 자동 생성
- [ ] **알림**: Slack, 카카오톡
- [ ] **결제**: 토스페이먼츠 연동

---

## 🛠️ 기술 스택

### MVP (Phase 1)
```
Frontend (Widget):   Vanilla JavaScript, CSS
Backend:             Supabase (PostgreSQL + Auth + Storage)
Admin Dashboard:     HTML, Tailwind CSS
Hosting:             Cloudflare Pages / Vercel
```

### SaaS (Phase 2)
```
Frontend (Widget):   TypeScript, Lit
Web Dashboard:       Next.js 14, Tailwind CSS, shadcn/ui
Backend:             Supabase Edge Functions
Database:            PostgreSQL (Supabase)
Payment:             토스페이먼츠
Monitoring:          Sentry, Vercel Analytics
```

---

## 📦 설치 및 사용

### CDN (가장 빠름!)

```html
<!-- CSS -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/odada-o/baroQA@main/packages/vanilla/dist/baroqa.css">

<!-- JS -->
<script src="https://cdn.jsdelivr.net/gh/odada-o/baroQA@main/packages/vanilla/dist/baroqa.js"></script>

<!-- 초기화 -->
<script>
  window.BaroQA.init({ projectId: 'my-project' });
</script>
```

### NPM

```bash
npm install baroqa
```

**Vanilla JS / HTML:**
```javascript
import 'baroqa/dist/baroqa.css';
import BaroQA from 'baroqa';

BaroQA.init({ projectId: 'my-project' });
```

**React / Next.js:**
```jsx
import { useEffect } from 'react';
import 'baroqa/dist/baroqa.css';
import BaroQA from 'baroqa';

function App() {
  useEffect(() => {
    BaroQA.init({ projectId: 'my-project' });
    return () => BaroQA.destroy?.();
  }, []);

  return <YourApp />;
}
```

**Vue 3 / Nuxt:**
```vue
<script setup>
import { onMounted, onUnmounted } from 'vue';
import 'baroqa/dist/baroqa.css';
import BaroQA from 'baroqa';

onMounted(() => BaroQA.init({ projectId: 'my-project' }));
onUnmounted(() => BaroQA.destroy?.());
</script>
```

> 💡 **더 많은 예제**: [examples 디렉토리](./examples/)에서 React, Vue, Next.js, Nuxt 등 프레임워크별 상세 예제를 확인하세요.

## 📁 프로젝트 구조

```
baroQA/
├── packages/
│   └── vanilla/            # 메인 패키지 (모든 프레임워크 지원)
│       ├── dist/
│       │   ├── baroqa.css
│       │   ├── baroqa.js
│       │   └── baroqa-supabase.js
│       ├── package.json
│       └── README.md
├── examples/               # 프레임워크별 사용 예제
│   ├── vanilla-html.html
│   ├── react-example.jsx
│   ├── nextjs-app-router.tsx
│   ├── vue3-example.vue
│   ├── nuxt3-plugin.js
│   └── README.md
├── demo/
│   └── vanilla/            # 데모 페이지
└── docs/                   # 문서
    ├── setup/             # 설정 가이드
    └── technical/         # 기술 문서
```

---

## 📚 문서 가이드

### 🎨 기획자/PM
- **[PRD.md](./docs/planning/PRD.md)**: 프로젝트 비전, 타깃 고객, 경쟁 분석
- **[ROADMAP.md](./docs/planning/ROADMAP.md)**: Phase별 개발 일정 및 마일스톤

### 💻 개발자
- **[ARCHITECTURE.md](./docs/technical/ARCHITECTURE.md)**: 시스템 아키텍처, 기술 스택
- **[DATABASE.md](./docs/technical/DATABASE.md)**: DB 스키마, RLS 정책
- **[API_SPEC.md](./docs/api/API_SPEC.md)**: API 엔드포인트, 사용 예제

### 💼 투자자/파트너
- **[PRD.md](./docs/planning/PRD.md)** - "경쟁 분석" & "성공 지표" 섹션
- **[ROADMAP.md](./docs/planning/ROADMAP.md)** - "장기 로드맵" & "KPI" 섹션

---

## 🚀 빠른 시작 (개발 예정)

```bash
# 1. 저장소 클론
git clone https://github.com/odada-o/baroqa.git
cd baroqa

# 2. 위젯 개발 서버 실행
cd widget
npm install
npm run dev

# 3. 관리자 대시보드 실행
cd ../admin
npm install
npm run dev
```

> **참고**: 현재는 기획 단계이며, 실제 코드는 개발 예정입니다.

---

## 📅 개발 일정

| Phase | 기간 | 목표 | 상태 |
|-------|------|------|------|
| **기획** | 완료 | 문서화 완료 | ✅ |
| **Phase 1: MVP** | 7일 | 자체 사용 가능 | ⏳ 다음 단계 |
| **Phase 2: 베타** | 4주 | 외부 사용자 온보딩 | 📅 계획됨 |
| **Phase 3: 출시** | 8주 | 유료 고객 50개사 | 📅 계획됨 |

**현재 상태**: ✅ 기획 완료 → ⏳ MVP 개발 시작 준비 중

---

## 🎯 성공 지표 (KPI)

### MVP 단계
- [ ] 본인의 SI 프로젝트에서 1주일간 사용
- [ ] 실제 피드백 10건 이상 수집
- [ ] 클라이언트 만족도 확인

### 정식 출시 후 6개월
- [ ] 유료 고객 50개사
- [ ] MRR (월간 반복 수익) ₩1,000,000
- [ ] NPS (고객 만족도) 40 이상

---

## 💰 비즈니스 모델

### 요금제 (예정)

| 플랜 | 가격 | 기능 |
|------|------|------|
| **Free** | ₩0 | 1 프로젝트, 월 30개 피드백 |
| **Starter** | ₩9,900/월 | 3 프로젝트, 무제한 피드백 |
| **Pro** | ₩29,000/월 | 무제한 프로젝트, 팀 기능, GitHub 연동 |

---

## 🏆 경쟁 우위

| 항목 | 바로QA | Marker.io | BugHerd |
|------|--------|-----------|---------|
| **가격** | ₩9,900~/월 | $39~/월 | $33~/월 |
| **한국어** | ✅ 완벽 지원 | ❌ 영어만 | ❌ 영어만 |
| **설치** | 1분 (1줄 코드) | 5분 | 5분 |
| **국내 PG** | ✅ 토스 | ❌ Stripe | ❌ Stripe |
| **카톡 알림** | ✅ 지원 예정 | ❌ | ❌ |

---

## 🤝 기여하기

현재는 기획 단계이며, Phase 1 MVP 개발 시작 전입니다.

개발이 시작되면 기여 가이드(`CONTRIBUTING.md`)를 작성할 예정입니다.

---

## 📄 라이선스

TBD (추후 결정)

---

## 📞 연락처

- **프로젝트 리드**: odada-o
- **GitHub**: (추가 예정)
- **이메일**: (추가 예정)

---

## 🙏 감사의 말

이 프로젝트는 실제 SI 프로젝트에서 겪은 QA 커뮤니케이션의 어려움에서 출발했습니다.

모든 개발자와 클라이언트가 더 효율적으로 협업할 수 있기를 바랍니다.

---

**Status**: ✅ Planning Complete | ⏳ Development Ready
**Last Updated**: 2025-01-08
**Next Milestone**: Day 1 - Supabase 설정 및 DB 구축
# baroQA
