# 바로QA - 기술 아키텍처 문서

## 1. 시스템 아키텍처 개요

### 1.1 전체 구조도

```
┌─────────────────────────────────────────────────────────────┐
│                      고객사 웹사이트                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  <script src="https://cdn.baroqa.com/widget.js">      │ │
│  │                                                        │ │
│  │  ┌──────────────┐                                     │ │
│  │  │  Widget UI   │ (Floating Button + Modal)          │ │
│  │  └──────┬───────┘                                     │ │
│  └─────────┼─────────────────────────────────────────────┘ │
└────────────┼──────────────────────────────────────────────┘
             │ HTTP POST
             ▼
    ┌────────────────────┐
    │   Supabase Cloud   │
    ├────────────────────┤
    │  - Database (PG)   │◄──┐
    │  - Auth            │   │
    │  - Storage         │   │
    │  - Realtime        │   │
    └────────┬───────────┘   │
             │ REST API      │ Supabase Client
             ▼               │
    ┌────────────────────┐   │
    │ Admin Dashboard    │───┘
    │  (Static Web App)  │
    ├────────────────────┤
    │  - admin.html      │
    │  - dashboard.js    │
    └────────────────────┘
             │
             │ GitHub API (Optional)
             ▼
    ┌────────────────────┐
    │  GitHub Issues     │
    └────────────────────┘
```

### 1.2 아키텍처 설계 원칙

1. **Serverless-First**: 백엔드 서버 없이 BaaS(Supabase) 활용
2. **Static Hosting**: 위젯과 대시보드는 CDN에서 정적 파일로 서빙
3. **Zero Configuration**: 클라이언트는 스크립트 태그 하나만 삽입
4. **Progressive Enhancement**: Phase 1 → Phase 2로 점진적 기능 확장

---

## 2. Phase 1 MVP 기술 스택

### 2.1 클라이언트 위젯 (widget.js)

#### 기술 선택
```
언어: Vanilla JavaScript (ES6+)
스타일: Pure CSS (No framework)
빌드: Vite (번들링 + 압축)
호스팅: Cloudflare Pages / Vercel (CDN)
```

#### 주요 책임
- DOM 조작으로 위젯 UI 렌더링
- 사용자 입력 수집
- 브라우저 메타데이터 자동 수집
- Supabase REST API로 데이터 전송

#### 핵심 코드 구조
```javascript
// widget.js (약 200줄 예상)

class BaroQAWidget {
  constructor(config) {
    this.apiUrl = config.apiUrl;
    this.apiKey = config.apiKey;
    this.init();
  }

  init() {
    this.createFloatingButton();
    this.attachEventListeners();
  }

  createFloatingButton() {
    // FAB(Floating Action Button) 생성
  }

  openModal() {
    // 피드백 입력 모달 표시
  }

  collectMetadata() {
    return {
      url: window.location.href,
      userAgent: navigator.userAgent,
      resolution: `${window.innerWidth}x${window.innerHeight}`,
      timestamp: new Date().toISOString()
    };
  }

  async submitFeedback(content, author) {
    const payload = {
      content,
      author_name: author.name,
      author_email: author.email,
      ...this.collectMetadata()
    };

    await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'apikey': this.apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
  }
}

// 자동 초기화
window.BaroQA = new BaroQAWidget({
  apiUrl: 'https://[PROJECT_ID].supabase.co/rest/v1/feedbacks',
  apiKey: '[ANON_KEY]'
});
```

### 2.2 백엔드 (Supabase)

#### 왜 Supabase인가?
| 기능 | Supabase | Firebase | 직접 구축 |
|------|----------|----------|----------|
| 개발 속도 | ⚡⚡⚡ 즉시 | ⚡⚡ 빠름 | ⚡ 느림 |
| 비용 (MVP) | 무료 | 무료 | EC2 비용 |
| PostgreSQL | ✅ | ❌ NoSQL | ✅ |
| REST API | ✅ 자동 생성 | ❌ | 직접 코딩 |
| Realtime | ✅ | ✅ | WebSocket 구현 |
| SQL 쿼리 | ✅ 직접 작성 | ❌ | ✅ |

#### Supabase 설정

```sql
-- 1. Database Schema
CREATE TABLE feedbacks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  content TEXT NOT NULL,
  author_name TEXT,
  author_email TEXT,
  page_url TEXT NOT NULL,
  browser_info TEXT,
  screen_resolution TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Row Level Security (RLS)
ALTER TABLE feedbacks ENABLE ROW LEVEL SECURITY;

-- 누구나 INSERT 가능 (피드백 제출)
CREATE POLICY "Anyone can submit feedback"
  ON feedbacks FOR INSERT
  WITH CHECK (true);

-- 관리자만 SELECT/UPDATE 가능
CREATE POLICY "Only admins can view feedback"
  ON feedbacks FOR SELECT
  USING (auth.role() = 'authenticated');

-- 3. 인덱스 (성능 최적화)
CREATE INDEX idx_feedbacks_created_at ON feedbacks(created_at DESC);
CREATE INDEX idx_feedbacks_status ON feedbacks(status);
```

#### 환경 변수 설정
```env
SUPABASE_URL=https://[PROJECT_ID].supabase.co
SUPABASE_ANON_KEY=[YOUR_ANON_KEY]
SUPABASE_SERVICE_KEY=[YOUR_SERVICE_KEY]  # 관리자용
```

### 2.3 관리자 대시보드 (admin.html)

#### 기술 선택
```
구조: Single HTML File (SPA 아님)
스타일: Tailwind CSS (CDN)
로직: Vanilla JavaScript + Supabase JS Client
인증: 환경 변수 기반 간단 비밀번호
```

#### 핵심 기능 구현

```html
<!DOCTYPE html>
<html>
<head>
  <title>바로QA - 관리자</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
</head>
<body>
  <div id="app">
    <!-- 로그인 폼 -->
    <div id="login-form">
      <input type="password" id="password" placeholder="관리자 비밀번호">
      <button onclick="login()">로그인</button>
    </div>

    <!-- 피드백 목록 -->
    <div id="dashboard" style="display:none">
      <table id="feedbacks-table"></table>
    </div>
  </div>

  <script>
    const supabase = supabase.createClient(
      'https://[PROJECT_ID].supabase.co',
      '[SERVICE_KEY]'
    );

    async function loadFeedbacks() {
      const { data, error } = await supabase
        .from('feedbacks')
        .select('*')
        .order('created_at', { ascending: false });

      renderTable(data);
    }

    async function updateStatus(id, newStatus) {
      await supabase
        .from('feedbacks')
        .update({ status: newStatus, updated_at: new Date() })
        .eq('id', id);

      loadFeedbacks(); // 새로고침
    }
  </script>
</body>
</html>
```

---

## 3. Phase 2 SaaS 기술 스택

### 3.1 프론트엔드 업그레이드

#### 위젯 고도화
```
기술 스택:
- TypeScript (타입 안정성)
- Lit (경량 Web Components)
- html2canvas (스크린샷)
- Vite (번들링)
```

#### 관리자 대시보드 재구축
```
프레임워크: Next.js 14 (App Router)
스타일: Tailwind CSS + shadcn/ui
상태 관리: Zustand
차트: Recharts
드래그앤드롭: @dnd-kit/core (칸반보드)
```

### 3.2 백엔드 확장

#### Supabase Functions (Edge Functions)
```typescript
// supabase/functions/create-github-issue.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

serve(async (req) => {
  const { feedback } = await req.json();

  // GitHub API 호출
  const response = await fetch('https://api.github.com/repos/[OWNER]/[REPO]/issues', {
    method: 'POST',
    headers: {
      'Authorization': `token ${Deno.env.get('GITHUB_TOKEN')}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title: `[바로QA] ${feedback.page_url}`,
      body: feedback.content,
      labels: ['baroqa-feedback']
    })
  });

  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
});
```

#### Database Schema 확장
```sql
-- 사용자 테이블
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 프로젝트 테이블
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  api_key TEXT UNIQUE DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 팀 멤버 테이블
CREATE TABLE project_members (
  project_id UUID REFERENCES projects(id),
  user_id UUID REFERENCES users(id),
  role TEXT CHECK (role IN ('admin', 'member', 'viewer')),
  PRIMARY KEY (project_id, user_id)
);

-- feedbacks 테이블에 project_id 추가
ALTER TABLE feedbacks ADD COLUMN project_id UUID REFERENCES projects(id);
```

### 3.3 인프라

#### CDN 및 호스팅
```
위젯 JS: Cloudflare CDN (전 세계 캐싱)
웹 대시보드: Vercel (Next.js 최적화)
이미지 스토리지: Supabase Storage
```

#### 모니터링
```
에러 트래킹: Sentry
분석: Google Analytics 4
성능 모니터링: Vercel Analytics
```

---

## 4. 보안 고려사항

### 4.1 데이터 보안
- [ ] HTTPS 강제 (모든 통신)
- [ ] Supabase RLS로 데이터 접근 제어
- [ ] API Key Rotation (프로젝트별 키 재발급)
- [ ] XSS 방지 (사용자 입력 sanitize)

### 4.2 개인정보 보호
- [ ] 이메일 수집 시 동의 체크박스
- [ ] GDPR 준수 (EU 고객 대상 시)
- [ ] 개인정보 삭제 요청 기능 (Right to be forgotten)

### 4.3 Rate Limiting
```javascript
// Supabase Edge Function에서 구현
const rateLimiter = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const limit = rateLimiter.get(ip) || { count: 0, resetTime: now + 60000 };

  if (now > limit.resetTime) {
    limit.count = 0;
    limit.resetTime = now + 60000;
  }

  limit.count++;
  rateLimiter.set(ip, limit);

  return limit.count <= 10; // 분당 10개 제한
}
```

---

## 5. 성능 최적화

### 5.1 위젯 로딩 성능
```javascript
// 비동기 지연 로딩
(function() {
  const script = document.createElement('script');
  script.src = 'https://cdn.baroqa.com/widget.js';
  script.async = true;
  script.defer = true;
  document.head.appendChild(script);
})();
```

### 5.2 번들 사이즈 목표
```
widget.js: < 50KB (gzipped)
admin.html: < 100KB (초기 로드)
```

### 5.3 데이터베이스 쿼리 최적화
- 인덱스 활용 (created_at, status)
- 페이지네이션 (한 페이지당 20개)
- Connection Pooling (Supabase 자동 지원)

---

## 6. 배포 전략

### 6.1 CI/CD 파이프라인

```yaml
# .github/workflows/deploy.yml
name: Deploy Widget

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build widget
        run: npm run build
      - name: Deploy to Cloudflare
        run: npx wrangler pages publish dist
```

### 6.2 버전 관리
```
widget.js 버전 관리:
- https://cdn.baroqa.com/widget.js (latest)
- https://cdn.baroqa.com/widget@1.0.0.js (특정 버전)
```

---

## 7. 다음 문서
- [데이터베이스 스키마](./DATABASE.md)
- [API 명세서](../api/API_SPEC.md)
- [개발 로드맵](../planning/ROADMAP.md)
